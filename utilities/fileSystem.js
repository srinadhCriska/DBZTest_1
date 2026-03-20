const fs=require("fs");

const readingFileFunc=(filePath)=>{
    try{
        const data=fs.readFileSync(filePath);
     const parsedData=JSON.parse(data);
     return parsedData
    }
    catch(error){
         console.log("Error while fetching data: ",error);
    }
     
}

const modifyingFileFunc=(filePath,data)=>{
    try{ 
        fs.writeFileSync(filePath,(JSON.stringify(data),null ,2));
    }
    catch(error){
       console.log("Error while modifying the data: ",error);
    }
}

module.exports={
    readingFileFunc,
    modifyingFileFunc
}