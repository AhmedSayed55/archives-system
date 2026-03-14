const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();

// Set up storage configuration for multer
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, 'uploads/'); // Files will be saved in the 'uploads' directory
  },
  filename: function(req, file, cb) {
    // Create a unique filename using the original name and timestamp
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  }
})