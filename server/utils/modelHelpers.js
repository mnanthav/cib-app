/*===========================================================================
  File: ./server/utils/modelHelpers.js
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const validator = require('validator');

//------------------------------------------------------------- HELPERS
//------------------------------------------------- isArrUnique(arr)
const isArrUnique = (arr) => {
  if (!Array.isArray(arr)) return arr;

  const newArr = arr.map((x) => String(x).trim()).filter(Boolean);
  const cleanedArr = newArr.map((x) => validator.escape(x));

  return [...new Set(cleanedArr)];
};
//------------------------------------------------- validateUrl(url)
const validateUrl = (url) => {
  if (!url) return true; // allow empty strings

  return validator.isURL(url, { require_protocol: true });
};
//------------------------------------------------- dedupeArr(arr, key)
const dedupeArr = (arr, key) => {
  if (!Array.isArray(arr)) return arr; // return if not an array

  const seen = new Set();
  return arr
    .map((obj) => {
      if (!obj || typeof obj !== 'object') return null; // skip non-objects
      
      const rawVal = obj[key];
      const cleanVal = String(rawVal ?? '').trim().toLowerCase();
      if (!cleanVal) return null; // skip empty values

      return { ...obj, [key]: validator.escape(cleanVal) };
    })
    .filter(Boolean)
    .filter((obj) => {
      const val = obj[key];
      if (seen.has(val)) return false;

      seen.add(val);
      return true;
    });
};
//------------------------------------------------------------ EXPORTS
module.exports = {
  isArrUnique,
  validateUrl,
  dedupeArr,
};
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/