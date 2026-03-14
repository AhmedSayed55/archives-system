const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "uploads/ElOhdaElKamlStrategy");
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      const extension = path.extname(file.originalname);
      cb(null, file.fieldname + "-" + uniqueSuffix + extension);
    },
});


const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
      const errors = [];
  
      // // Check if this is an update request (i.e., no title is provided in the body)
      // const isUpdate = !req.body.title;
  
      // // For new uploads, ensure title is provided
      // if (!isUpdate) {
      //   if (!req.body.title || req.body.title.trim() === "") {
      //     errors.push({
      //       type: "field",
      //       msg: "Title is required",
      //       path: "title",
      //       location: "body"
      //     });
      //   }
      // }
  
      // Check if the uploaded file is a PDF
    //   if (file.mimetype !== "application/pdf") {
    //     errors.push({
    //       type: "field",
    //       msg: "File must be a PDF format",
    //       path: "filePath",
    //       location: "body"
    //     });
    //   }
  
      // If there are errors, pass them as an error object
      if (errors.length > 0) {
        const err = new Error("Validation failed");
        err.statusCode = 422;
        err.errors = errors;
        return cb(err);
      }
  
      // If no errors, proceed with the upload
      cb(null, true);
    }
});
  
module.exports = upload;