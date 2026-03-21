const express = require("express");

const app = express();

app.use(express.json());

// importing the controller methods

const { getAllCharsData } = require("./controller/allChars.controller");
const { addNewCharCntrl } = require("./controller/addNewChar.controller");
const { delCharCntrl } = require("./controller/delChar.controller");

//import validation middleware

const { validateNewChar } = require("./validations/validation");
const { delCharValidation } = require("./validations/validation");

// Get all characters data

app.get("/", getAllCharsData);

// Add a new character

app.post("/addNewChar", validateNewChar, addNewCharCntrl);

//del a character

app.delete("/delChar", delCharValidation, delCharCntrl);

//Starting the server

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server is started on port: ${PORT}`);
});
