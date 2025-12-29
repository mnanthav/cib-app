/*===========================================================================
  File: ./server/seeds/concepts-from-taxonomy-seed.js
  ---------
  Created on: 2025-12-26
  -------------------------------------------------------------------------
  Desc: Seed runner for concept colletion to create skeletons from 
        existing taxonomy docs (one doc/component[elements])
  -------------------------------------------------------------------------
  Packages:
  -------------------------------------------------------------------------
  * Insert missing/new only (safe) (mode = upsert):
        node ./seeds/concepts-from-taxonomy-seed.js --level=beginner --mode=upsert
  ---------------
  * Refresh/update structure from taxonomy (mode = refresh):
        node ./seeds/concepts-from-taxonomy-seed.js --level=beginner --mode=refresh
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({
    path: path.join(__dirname, '..', '.env')
});
//------------------------------------------------
const dbConnect = require('../config/db');
const Taxonomy = require('../models/taxonomyModel');
const Concept = require('../models/conceptModel');
//------------------------------------------------------------- HELPERS
const {
    normalizeString
} = require('../utils/seedHelpers');
//------------------------------------------------------------- BUILDERS
function buildSyntaxSkeleton() {
    return [
        {
            slug: "ex-01",
            caption: "",
            code: "",
            output: "",
            explain: "",
            status: "draft",
            order: 0,
            tags: [],
        },
    ];
}

function buildElementSkeleton(taxElement) {
    return {
        elementSlug: normalizeString(taxElement.slug),
        title: taxElement.title  || "",
        order: typeof taxElement.order === "number" ? taxElement.order : 0,
        defn: "",
        pseudoCode: "",
        pitfalls: "",
        notes: "",
        status: "draft",
        tags: [],
        syntax: buildSyntaxSkeleton(),
    };
}

// Merge existing element with taxonomy element 
// (preserve content but update/refresh title/order)
function mergeElement(currentEle, newTaxEle) {
    const merged = {
        ...currentEle,
        title: newTaxEle.title || currentEle.title || "",
        order: typeof newTaxEle.order === "number" ? newTaxEle.order : (currentEle.order ?? 0),

        // Check fields: status + tags + syntax
        status: currentEle.status || "draft",
        tags: Array.isArray(currentEle.tags) ? currentEle.tags : [],
        syntax: Array.isArray(currentEle.syntax) ? currentEle.syntax : [],
    };

    // Check if syntax items have status + order + at least one example
    if (!merged.syntax.length) { // if empty, build skeleton
        merged.syntax = buildSyntaxSkeleton();
    }

    // Otherwise, check each syntax item for all other fields
    merged.syntax = merged.syntax.map((syn, idx) => ({
        slug: syn.slug || `ex-${String(idx + 1).padStart(2, '0')}`,
        order: typeof syn.order === "number" ? syn.order : idx,
        caption: syn.caption ?? "",
        code: syn.code ?? "",
        output: syn.output ?? "",
        explain: syn.explain ?? "",
        status: syn.status || "draft",
        tags: Array.isArray(syn.tags) ? syn.tags : [],
    }));

    return merged;
}
//------------------------------------------------------------- SEED FUNCTION
async function seedConceptsFromTaxonomy(
    { level = "beginner", mode = "upsert" } = {}
) {
    // Validate mongo connection URI
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) { // If not found, exit
        console.error("Error: MONGO_URI is not defined in '.env'!");
        process.exit(1);
    }

    // Connect to DB
    console.log("Connecting to MongoDB...");
    await dbConnect(mongoUri);

    try {
        // Normalize arguments
        const conceptLv = normalizeString(level);
        const conceptMode = normalizeString(mode);

        // Find taxonomies for specified level
        console.log(`Fetching taxonomies for level '${conceptLv}'...`);
        const taxonomies = await Taxonomy
            .find({ level: conceptLv })
            .lean();
        if (!taxonomies.length) { // If not found, close DB connection & exit
            console.log(`No taxonomies found for level '${conceptLv}'. Exiting.`);
            await mongoose.connection.close();
            process.exit(0);
        }

        let inserts = 0;
        let updates = 0;
        let count = 0;

        for (const tax of taxonomies) {
            const langSlug = normalizeString(tax.langSlug);
            const taxLevel = normalizeString(tax.level);

            for (const mod of tax.modules || []) {
                const moduleSlug = normalizeString(mod.slug);

                for (const comp of mod.components || []) {
                    const componentSlug = normalizeString(comp.slug);

                    // Build elements array from taxonomy component
                    const taxElements = (comp.elements || [])
                        .filter((e) => e && e.slug)
                        .map((e) => ({
                            slug: normalizeString(e.slug),
                            title: e.title || "",
                            order: typeof e.order === "number" ? e.order : 0,
                        }))
                        .filter((e) => !!e.slug) // only with valid slugs
                        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

                    const filter = {
                        langSlug,
                        level: taxLevel,
                        moduleSlug,
                        componentSlug,
                    };

                    if (conceptMode === "refresh") {
                        // refesh = merge + update existing concept
                        const isConcept = await Concept.findOne(filter).lean();
                        if (!isConcept) {
                            const newConcept = {
                                ...filter,
                                summary: "",
                                status: "draft",
                                tags: [],
                                elements: taxElements.map(buildElementSkeleton),
                            };

                            await Concept.create(newConcept);
                            inserts++;
                            count++;
                            continue;
                        }

                        // Map existing elements by slug
                        const currentMap = new Map(
                            (isConcept.elements || []).map((e) => [normalizeString(e.elementSlug), e])
                        );

                        // Build merged list based on taxonomy order
                        const mergedElements = taxElements.map((te) => {
                            const isElement = currentMap.get(te.slug);
                            if (!isElement) { // If not found, create skeleton
                                return buildElementSkeleton(te);
                            }
                            return mergeElement(isElement, te)
                        });

                        const updatedSlugs = new Set(taxElements.map((e) => e.slug));
                        const newElements = (isConcept.elements || []).filter(
                            (e) => e 
                                && e.elementSlug 
                                && !updatedSlugs.has(normalizeString(e.elementSlug))
                        );

                        // Push new elements to end to keep stable order (don't destroy data)
                        const elementOrder = 
                            mergedElements.length > 0
                                ? Math.max(...mergedElements.map((me) => me.order ?? 0)) + 100
                                : 1000;

                        newElements.forEach((nEle, idx) => {
                            const cleanedEle = {
                                ...nEle,
                                elementSlug: normalizeString(nEle.elementSlug),
                                title: nEle.title || "",
                                order: typeof nEle.order === "number" ? nEle.order : (elementOrder + idx),
                                status: nEle.status || "draft",
                                tags: Array.isArray(nEle.tags) ? nEle.tags : [],
                                syntax: Array.isArray(nEle.syntax) ? nEle.syntax : buildSyntaxSkeleton(),
                            };

                            // Check if syntax objects have status + order
                            cleanedEle.syntax = cleanedEle.syntax.length
                                ? cleanedEle.syntax.map((syn, sidx) => ({
                                    slug: syn.slug || `ex-${String(sidx + 1).padStart(2, '0')}`,
                                    order: typeof syn.order === "number" ? syn.order : sidx,
                                    caption: syn.caption ?? "",
                                    code: syn.code ?? "",
                                    output: syn.output ?? "",
                                    explain: syn.explain ?? "",
                                    status: syn.status || "draft",
                                    tags: Array.isArray(syn.tags) ? syn.tags : [],
                                })) 
                                : buildSyntaxSkeleton();

                            mergedElements.push(cleanedEle);
                        });

                        await Concept.updateOne(
                            filter,
                            {
                                $set: {
                                    // Keep existing summary + status + tags
                                    summary: isConcept.summary ?? "",
                                    status: isConcept.status ?? "draft",
                                    tags: Array.isArray(isConcept.tags) ? isConcept.tags : [],
                                    elements: mergedElements,
                                },
                            },
                            { runValidators: true }
                        );

                        updates++;
                        count++;
                    } 
                    else {
                        // upsert = create new (missing) concept docs
                        const insertData = {
                            ...filter,
                            summary: "",
                            status: "draft",
                            tags: [],
                            elements: taxElements.map(buildElementSkeleton),
                        };

                        // Upsert concept doc
                        const newConcept = await Concept.updateOne(
                            filter,
                            { $setOnInsert: insertData },
                            { upsert: true, runValidators: true }
                        );

                        // Count only new inserts
                        if (newConcept?.upsertedCount) {
                            inserts += newConcept.upsertedCount;
                        }
                        else if (newConcept?.upsertedId) {
                            inserts += 1;
                        }

                        count++;
                    }
                }
            }
        }
        console.log("=============================================");
        console.log(`Mode: ${mode}`);
        console.log(`Level: ${level}`);
        console.log(`Processed: ${count} concept nodes from taxonomy.`);
        console.log(`Inserted: ${inserts}`);
        console.log(`Refreshed: ${updates}`);
        console.log("=============================================");

        console.log("Concept seeding from taxonomy completed. Exiting.");
        await mongoose.connection.close();
        process.exit(0);
    }
    catch (err) {
        console.error("Error seeding concepts from taxonomy:", err);
        console.log("Closing DB connection and exiting.");
        await mongoose.connection.close();
        process.exit(1);
    }
}

//------------------------------------------------------------ ARGS
const levelArg = process.argv.find((lv) => lv.startsWith('--level='));
const modeArg = process.argv.find((md) => md.startsWith('--mode='));

const level = levelArg ? levelArg.split("=")[1] : "beginner";
const mode = modeArg ? modeArg.split("=")[1] : "upsert";
//------------------------------------------------------------ EXECUTE SEED
seedConceptsFromTaxonomy({ level, mode }).catch((err) => {
    console.error("Failed during concept seeding from taxonomy:", err);
    process.exit(1);
});
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/