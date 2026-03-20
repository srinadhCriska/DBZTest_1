const { fetchingCharsData } = require("../service/getChars");

const getAllCharsData = (req, res) => {
  const charsData = fetchingCharsData();

  res.status(200).json({
    code: "1111",
    message: "Fetched the characters successfully",
    charsData,
  });
};

module.exports = {
  getAllCharsData,
};
