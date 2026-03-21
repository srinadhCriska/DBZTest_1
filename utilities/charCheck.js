const e = require("express");
const { fetchingCharsData } = require("../service/getChars");
const { maxHeaderSize } = require("node:http");

const missingCharsFunc = (data) => {
  let missingKeys = [];

  let sampleData = [
    "id",
    "name",
    "ki",
    "maxKi",
    "race",
    "gender",
    "description",
    "image",
    "affiliation",
    "deletedAt",
  ];

  // checking if there is any missing field names (keys)

  for (let each of sampleData) {
    if (!(each in data)) {
      missingKeys.push(`${each} field is missing`);
    } else if (data[each] === "") {
      let val = missingKeys.push(`${each} field value is not provided`);
    }
  }

  return missingKeys;
};

const isCharAvailable = (data) => {
  const localData = fetchingCharsData();
  let result = true;

  result = localData.items.find((eachItem) => {
    if (!eachItem.name === data) {
      return false;
    }
  });

  return result;
};

module.exports = {
  missingCharsFunc,
  isCharAvailable,
};
