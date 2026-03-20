const { fetchingCharsData } = require("../service/getChars");
const { filePath } = require("../constants/constant");
const { modifyingFileFunc } = require("../utilities/fileSystem");

const delCharCntrl = (req, res) => {
  const { userName } = req.body;
  const characterData = fetchingCharsData();

  const modifiedItemsArr = characterData.items.filter(
    (eachItem) => eachItem.name !== userName,
  );

  characterData.items = modifiedItemsArr;
  characterData.meta.totalItems = modifiedItemsArr.length;

  modifyingFileFunc(filePath, characterData);

  res.status(200).json({
    code: "1111",
    message: "Deleted character successfully",
  });
};

module.exports = {
  delCharCntrl,
};
