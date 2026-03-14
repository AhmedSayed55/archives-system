const { where } = require("sequelize");
const { MokatabatSaderaInternal } = require("../models");
const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");
const fs = require('fs');
const path = require('path');


const createMokatabatSaderaInternal = async (req, res) => {
    const userId = req.user.id;
    const { code, topic, date, elGehaElSaderLaha, elGehaElMorsalMenha } = req.body;

    // Get file names or use defaults
    const imageFiles = req.files?.image || [];
    const pdfFile = req.files?.filePdf?.[0];

    const imageFilenames = imageFiles.length
        ? imageFiles.map(file => file.filename)
        : null;

    const filePdf = pdfFile ? pdfFile.filename : null;

    try {
        // Create the document
        const mokatabatSaderaInternal = await MokatabatSaderaInternal.create({
            code,
            topic,
            date,
            elGehaElSaderLaha,
            elGehaElMorsalMenha,
            image: JSON.stringify(imageFilenames),
            filePdf: filePdf,
            userId,
        });

        return res.status(201).json({
            message: "mokatabatSaderaInternal created successfully",
            data: mokatabatSaderaInternal,
            images: imageFilenames != null ? imageFilenames.map(name => `${req.protocol}://${req.get('host')}/${name}`):null,
            file: `${req.protocol}://${req.get('host')}/${filePdf}`
        });
    } catch (error) {
        console.error("Error creating mokatabatSaderaInternal:", error);
        return res.status(500).json({
            error: "An error occurred while creating mokatabatSaderaInternal",
        });
    }
};





const getAllMokatabatSaderaInternal = async (req, res) => {
    try {
        // Find all records where userId matches the logged-in user's id
        const mokatabat = await MokatabatSaderaInternal.findAll({
            where: { userId: req.user.id }
        });


        // // Loop through each record and modify the hesab_attachment field
        // const updatedMokatabatSaderaInternal = mokatabatSaderaInternal.map((item) => {
        //     // Modify the hesab_attachment to include the full URL
        //     const imageUrl = `${req.protocol}://${req.get('host')}/${item.image.trim()}`;
        //     const fileUrl = `${req.protocol}://${req.get('host')}/${item.filePdf.trim()}`;
        //     return { ...item.dataValues, filePdf: fileUrl, image: imageUrl }; // Return updated record
        // });

            const updated = mokatabat.map((item) => {
            const imageArray = JSON.parse(item.image || "[]");
            const imageUrls = imageArray? imageArray.map(filename => `${req.protocol}://${req.get('host')}/${filename}`):null;
            const fileUrl = item.filePdf != null ?`${req.protocol}://${req.get('host')}/${item.filePdf}`:null;
            return { ...item.dataValues, image: imageUrls, filePdf: fileUrl };
        });

        return res.status(200).json({
            message: "MokatabatSaderaInternal records retrieved successfully.",
            data: updated
        });

    } catch (error) {
        console.error("Error retrieving records:", error);
        return res.status(500).json({
            error: "An error occurred while retrieving records.",
        });
    }
};

// const deleteMokatabatSaderaInternal = async (req, res) => {
//     const { id } = req.params;

//     try {
//         // Find the record by ID
//         const mokatabatSaderaInternal = await MokatabatSaderaInternal.findOne({
//             where: { id: id, userId: req.user.id }
//         });

//         if (!mokatabatSaderaInternal) {
//             return res.status(404).json({
//                 error: "hesabElSanf record not found."
//             });
//         }

//         if (mokatabatSaderaInternal.filePdf != "default.pdf") {
//             // Get the attachment file path
//             const filePath = path.join('uploads', "MokatabatSaderaInternal", mokatabatSaderaInternal.filePdf); // Adjust path as needed

//             // Delete the file if it exists
//             if (fs.existsSync(filePath)) {
//                 fs.unlinkSync(filePath);
//             }
//         }

//         if (mokatabatSaderaInternal.image != "default.pdf") {
//             // Get the attachment file path
//             const filePath = path.join('uploads', "MokatabatSaderaInternal", mokatabatSaderaInternal.image); // Adjust path as needed

//             // Delete the file if it exists
//             if (fs.existsSync(filePath)) {
//                 fs.unlinkSync(filePath);
//             }
//         }

//         // Delete the record from the database
//         await mokatabatSaderaInternal.destroy();

//         return res.status(200).json({
//             message: "mokatabatSaderaInternal record and its attachment deleted successfully."
//         });
//     } catch (error) {
//         console.error("Error deleting mokatabatSaderaInternal record:", error);
//         return res.status(500).json({
//             error: "An error occurred while deleting the mokatabatSaderaInternal record."
//         });
//     }
// };


const deleteMokatabatSaderaInternal = async (req, res) => {
  const { id } = req.params;

  try {
    const mokatabatSaderaInternal = await MokatabatSaderaInternal.findOne({
      where: { id: id, userId: req.user.id }
    });

    if (!mokatabatSaderaInternal) {
      return res.status(404).json({
        error: "لم يتم العثور على المكاتبة."
      });
    }

    // حذف ملف PDF إذا لم يكن هو الافتراضي
    if (mokatabatSaderaInternal.filePdf && mokatabatSaderaInternal.filePdf !== "default.pdf") {
      const pdfPath = path.join('uploads', 'MokatabatSaderaInternal', mokatabatSaderaInternal.filePdf);
      if (fs.existsSync(pdfPath)) {
        fs.unlinkSync(pdfPath);
      }
    }

    // حذف الصور الموجودة في imagePaths (إن وجدت)
    if (Array.isArray(mokatabatSaderaInternal.image)) {
      mokatabatSaderaInternal.image.forEach(imageFile => {
        const imagePath = path.join('uploads', 'MokatabatSaderaInternal', imageFile);
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      });
    }

    // حذف السجل من قاعدة البيانات
    await mokatabatSaderaInternal.destroy();

    return res.status(200).json({
      message: "تم حذف المكاتبة والمرفقات بنجاح."
    });

  } catch (error) {
    console.error("حدث خطأ أثناء الحذف:", error);
    return res.status(500).json({
      error: "حدث خطأ أثناء محاولة حذف السجل."
    });
  }
};


const getImagesOfMokatabatSaderaInternal = async (req, res) => {
    const { id } = req.params;

    try {
        const record = await MokatabatSaderaInternal.findOne({
            where: { id: id, userId: req.user.id }
        });

        if (!record) {
            return res.status(404).json({
                error: "Record not found."
            });
        }

        const imageArray = JSON.parse(record.image || "[]");
        const imageUrls = imageArray.map(filename =>
            `${req.protocol}://${req.get('host')}/${filename}`
        );

        return res.status(200).json({
            message: "Images retrieved successfully.",
            images: imageUrls
        });

    } catch (error) {
        console.error("Error retrieving images:", error);
        return res.status(500).json({
            error: "An error occurred while retrieving images."
        });
    }
};



module.exports = {
    createMokatabatSaderaInternal,
    getAllMokatabatSaderaInternal,
    deleteMokatabatSaderaInternal,
    getImagesOfMokatabatSaderaInternal
}