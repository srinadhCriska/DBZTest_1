const { fetchingCharsData } = require("../service/getChars");
const { filePath } = require("../constants/constant");
const { modifyingFileFunc } = require("../utilities/fileSystem");

const addNewCharCntrl = (req, res) => {
  const newCharData = req.body;
  const characterData = fetchingCharsData();

  characterData.items.push(newCharData);
  characterData.meta.totalItems = characterData.items.length;

  modifyingFileFunc(filePath, characterData);

  res.status(200).json({
    code: "1111",
    message: "Added new character successfully",
  });
};

module.exports={
      addNewCharCntrl
}