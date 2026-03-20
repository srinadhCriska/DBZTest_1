const { filePath } = require("./constants/constant");
const { readingFileFunc } = require("./utilities/fileSystem");

const charactersData = readingFileFunc(filePath);

module.exports = {
  charactersData,
};
