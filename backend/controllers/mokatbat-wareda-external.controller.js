const { where } = require("sequelize");
const {  MokatabatWardaExternal } = require("../models");
const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");
const fs = require('fs');
const path = require('path');


const createMokatabatWaredaExternal = async (req, res) => {
    const userId = req.user.id;
    const { code, topic, date, elGehaElSaderLaha, elGehaElWaredMenha } = req.body;

    // Get file names or use defaults
    const imageFiles = req.files?.image || [];
    const pdfFile = req.files?.filePdf?.[0];

    const imageFilenames = imageFiles.length
        ? imageFiles.map(file => file.filename)
        : null;

    const filePdf = pdfFile ? pdfFile.filename : null;

    try {
        // Create the document
        const mokatabatWaredaExternal = await MokatabatWardaExternal.create({
            code,
            topic,
            date,
            elGehaElSaderLaha,
            elGehaElWaredMenha,
            image: JSON.stringify(imageFilenames),
            filePdf: filePdf,
            userId,
        });

        return res.status(201).json({
            message: "created successfully",
            data: mokatabatWaredaExternal,
            images: imageFilenames != null ? imageFilenames.map(name => `${req.protocol}://${req.get('host')}/${name}`):null,
            file: `${req.protocol}://${req.get('host')}/${filePdf}`
        });
    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({
            error: "Creation error occurred",
        });
    }
};





const getAllMokatabatWaredaExternal = async (req, res) => {
    try {
        // Find all records where userId matches the logged-in user's id
        const mokatabat = await MokatabatWardaExternal.findAll({
            where: { userId: req.user.id }
        });


        // // Loop through each record and modify the hesab_attachment field
        // const updatedMokatabatWaredaExternal = mokatabatWaredaExternal.map((item) => {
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
            message: "MokatabatWaredaExternal records retrieved successfully.",
            data: updated
        });

    } catch (error) {
        console.error("Error retrieving MokatabatWaredaExternal records:", error);
        return res.status(500).json({
            error: "An error occurred while retrieving MokatabatWaredaExternal records.",
        });
    }
};



// const deleteMokatabatWaredaExternal = async (req, res) => {
//     const { id } = req.params;

//     try {
//         // Find the record by ID
//         const mokatabatWaredaExternal = await MokatabatWardaExternal.findOne({
//             where: { id: id, userId: req.user.id }
//         });

//         if (!mokatabatWaredaExternal) {
//             return res.status(404).json({
//                 error: "hesabElSanf record not found."
//             });
//         }

//         if (mokatabatWaredaExternal.filePdf != "default.pdf") {
//             // Get the attachment file path
//             const filePath = path.join('uploads', "MokatabatWaredaExternal", mokatabatWaredaExternal.filePdf); // Adjust path as needed

//             // Delete the file if it exists
//             if (fs.existsSync(filePath)) {
//                 fs.unlinkSync(filePath);
//             }
//         }

//         if (mokatabatWaredaExternal.image != "default.pdf") {
//             // Get the attachment file path
//             const filePath = path.join('uploads', "MokatabatWaredaExternal", mokatabatWaredaExternal.image); // Adjust path as needed

//             // Delete the file if it exists
//             if (fs.existsSync(filePath)) {
//                 fs.unlinkSync(filePath);
//             }
//         }

//         // Delete the record from the database
//         await mokatabatWaredaExternal.destroy();

//         return res.status(200).json({
//             message: "mokatabatWaredaExternal record and its attachment deleted successfully."
//         });
//     } catch (error) {
//         console.error("Error deleting mokatabatWaredaExternal record:", error);
//         return res.status(500).json({
//             error: "An error occurred while deleting the mokatabatWaredaExternal record."
//         });
//     }
// };

const deleteMokatabatWaredaExternal = async (req, res) => {
  const { id } = req.params;

  try {
    const mokatabatWaredaExtrenal = await MokatabatWardaExternal.findOne({
      where: { id: id, userId: req.user.id }
    });

    if (!mokatabatWaredaExtrenal) {
      return res.status(404).json({
        error: "لم يتم العثور على المكاتبة."
      });
    }

    // حذف ملف PDF إذا لم يكن هو الافتراضي
    if (mokatabatWaredaExtrenal.filePdf && mokatabatWaredaExtrenal.filePdf !== "default.pdf") {
      const pdfPath = path.join('uploads', 'mokatabatWaredaExtrenal', mokatabatWaredaExtrenal.filePdf);
      if (fs.existsSync(pdfPath)) {
        fs.unlinkSync(pdfPath);
      }
    }

    // حذف الصور الموجودة في imagePaths (إن وجدت)
    if (Array.isArray(mokatabatWaredaExtrenal.image)) {
      mokatabatWaredaExtrenal.image.forEach(imageFile => {
        const imagePath = path.join('uploads', 'mokatabatWaredaExtrenal', imageFile);
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      });
    }

    // حذف السجل من قاعدة البيانات
    await mokatabatWaredaExtrenal.destroy();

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


const getImagesOfMokatabatWaredaExternal = async (req, res) => {
    const { id } = req.params;

    try {
        const record = await MokatabatWardaExternal.findOne({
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
    createMokatabatWaredaExternal,
    getAllMokatabatWaredaExternal,
    deleteMokatabatWaredaExternal,
    getImagesOfMokatabatWaredaExternal
}