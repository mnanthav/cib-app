/*===========================================================================
  File: ./server/utils/modelHelpers.js
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
// Imports:
//----------------
const validator = require('validator');

//------------------------------------------------------------------
//-------------------------------------------------------- helper: isArrUnique
const isArrUnique = (arr) => {
  if (!Array.isArray(arr)) return arr;

  const newArr = arr.map(x => String(x).trim()).filter(Boolean);
  const cleanedArr = newArr.map(x => validator.escape(x));

  return [...new Set(cleanedArr)];
}
const validateUrl = (url) => {
  if (!url) return url;

  return validator.isURL(url, { require_protocol: true });
};

//------------------------------------------------------------------
// Export:
//----------------
module.exports = {
  isArrUnique,
  validateUrl
};
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/