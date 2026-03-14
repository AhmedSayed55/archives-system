const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, 'uploads/MokatabatWaredaExternal');
  },
  filename: function(req, file, cb) {
    // Create unique filename using current timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

// File filter function to validate file types
const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'image') {
    // Accept only images
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed for image field!'), false);
    }
  } else if (file.fieldname === 'filePdf') {
    // Accept only PDFs
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed for filePdf field!'), false);
    }
  } else {
    cb(null, false);
  }
};

// Initialize multer with our configuration
const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,

});

// Export the upload middleware
module.exports = upload;