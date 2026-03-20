const { fetchingCharsData } = require("../service/getChars");

const missingCharsFunc = (data) => {
  let missingData = [];

  for (let each in data) {
    if (!each) {
      missingData.push(each);
    }
  }
  console.log(missingData);
  return missingData;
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
  isCharAvailable
};
