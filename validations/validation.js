const { missingCharsFunc } = require("../utilities/charCheck");
const { isCharAvailable } = require("../utilities/charCheck");

const validateNewChar = (req, res, next) => {
  const newUserData = req.body;
  const missingDataArr = missingCharsFunc(newUserData);

  if (missingDataArr.length === 0) {
    console.log("All fields perfect");
    next();
  } else {
    res.status(401).json({
      code: "0000",
      message: "Missing some required fields",
      missingDataArr,
    });
  }
};

const delCharValidation = (req, res, next) => {
  const { userName } = req.body;
  const isDataThere = isCharAvailable(userName);

  if (!isDataThere) {
    next();
  } else {
    res.status(401).json({
      code: "000",
      message: "Username not found",
    });
  }
};

module.exports = {
  validateNewChar,
  delCharValidation,
};
