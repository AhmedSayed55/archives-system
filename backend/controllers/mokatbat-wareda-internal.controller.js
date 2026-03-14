const { where } = require("sequelize");
const { MokatabatWardaInternal } = require("../models");
const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");
const fs = require('fs');
const path = require('path');


// const createMokatabatWaredaInternal = async (req, res) => {
//     const userId = req.user.id;
//     const { code, topic, date, elGehaElSaderLaha, elGehaElWaredMenha } = req.body;

//     // Get file names or use defaults
//     const image = req.files && req.files.image ? req.files.image[0].filename : "default.png";
//     const filePdf = req.files && req.files.filePdf ? req.files.filePdf[0].filename : "default.pdf";

//     try {
//         // Create the document
//         const mokatabatWaredaInternal = await MokatabatWardaInternal.create({
//             code,
//             topic,
//             date,
//             elGehaElSaderLaha,
//             elGehaElWaredMenha,
//             image: image,
//             filePdf: filePdf,
//             userId,
//         });

//         return res.status(201).json({
//             message: "mokatabatWaredaInternal created successfully",
//             data: mokatabatWaredaInternal,
//             image: `${req.protocol}://${req.get('host')}/${image}`,
//             file: `${req.protocol}://${req.get('host')}/${filePdf}`
//         });
//     } catch (error) {
//         console.error("Error creating mokatabatWaredaInternal:", error);
//         return res.status(500).json({
//             error: "An error occurred while creating mokatabatWaredaInternal",
//         });
//     }
// };

const createMokatabatWaredaInternal = async (req, res) => {
    const userId = req.user.id;
    const { code, topic, date, elGehaElSaderLaha, elGehaElWaredMenha } = req.body;

    const imageFiles = req.files?.image || [];
    const pdfFile = req.files?.filePdf?.[0];

    const imageFilenames = imageFiles.length
        ? imageFiles.map(file => file.filename)
        : null;

    const filePdf = pdfFile ? pdfFile.filename : null;

    try {
        const mokatabatWaredaInternal = await MokatabatWardaInternal.create({
            code,
            topic,
            date,
            elGehaElSaderLaha,
            elGehaElWaredMenha,
            image: JSON.stringify(imageFilenames), // نحولها إلى JSON String
            filePdf: filePdf,
            userId,
        });

        return res.status(201).json({
            message: "Created successfully",
            data: mokatabatWaredaInternal,
            images: imageFilenames != null ?imageFilenames.map(name => `${req.protocol}://${req.get('host')}/${name}`):null,
            file: `${req.protocol}://${req.get('host')}/${filePdf}`
        });
    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({
            error: "Creation error occurred",
        });
    }
};




const getAllMokatabatWaredaInternal = async (req, res) => {
    try {
        const mokatabat = await MokatabatWardaInternal.findAll({
            where: { userId: req.user.id }
        });

        const updated = mokatabat.map((item) => {
            const imageArray = JSON.parse(item.image || "[]");
            const imageUrls = imageArray? imageArray.map(filename => `${req.protocol}://${req.get('host')}/${filename}`):null;
            const fileUrl = item.filePdf != null ?`${req.protocol}://${req.get('host')}/${item.filePdf}`:null;
            return { ...item.dataValues, image: imageUrls, filePdf: fileUrl };
        });

        return res.status(200).json({
            message: "Records retrieved successfully.",
            data: updated
        });

    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({
            error: "Retrieval error occurred.",
        });
    }
};

// const deleteMokatabatWaredaInternal = async (req, res) => {
//     const { id } = req.params;

//     try {
//         // Find the record by ID
//         const mokatabatWaredaInternal = await MokatabatWardaInternal.findOne({
//             where: { id: id, userId: req.user.id }
//         });

//         if (!mokatabatWaredaInternal) {
//             return res.status(404).json({
//                 error: "hesabElSanf record not found."
//             });
//         }

//         if (mokatabatWaredaInternal.filePdf != "default.pdf") {
//             // Get the attachment file path
//             const filePath = path.join('uploads', "MokatabatWaredaInternal", mokatabatWaredaInternal.filePdf); // Adjust path as needed

//             // Delete the file if it exists
//             if (fs.existsSync(filePath)) {
//                 fs.unlinkSync(filePath);
//             }
//         }

//         if (mokatabatWaredaInternal.image != "default.pdf") {
//             // Get the attachment file path
//             const filePath = path.join('uploads', "MokatabatWaredaInternal", mokatabatWaredaInternal.image); // Adjust path as needed

//             // Delete the file if it exists
//             if (fs.existsSync(filePath)) {
//                 fs.unlinkSync(filePath);
//             }
//         }

//         // Delete the record from the database
//         await mokatabatWaredaInternal.destroy();

//         return res.status(200).json({
//             message: "mokatabatWaredaInternal record and its attachment deleted successfully."
//         });
//     } catch (error) {
//         console.error("Error deleting mokatabatWaredaInternal record:", error);
//         return res.status(500).json({
//             error: "An error occurred while deleting the mokatabatWaredaInternal record."
//         });
//     }
// };


const deleteMokatabatWaredaInternal = async (req, res) => {
  const { id } = req.params;

  try {
    const mokatabatWaredaInternal = await MokatabatWardaInternal.findOne({
      where: { id: id, userId: req.user.id }
    });

    if (!mokatabatWaredaInternal) {
      return res.status(404).json({
        error: "لم يتم العثور على المكاتبة."
      });
    }

    // حذف ملف PDF إذا لم يكن هو الافتراضي
    if (mokatabatWaredaInternal.filePdf && mokatabatWaredaInternal.filePdf !== "default.pdf") {
      const pdfPath = path.join('uploads', 'MokatabatWaredaInternal', mokatabatWaredaInternal.filePdf);
      if (fs.existsSync(pdfPath)) {
        fs.unlinkSync(pdfPath);
      }
    }

    // حذف الصور الموجودة في imagePaths (إن وجدت)
    if (Array.isArray(mokatabatWaredaInternal.image)) {
      mokatabatWaredaInternal.image.forEach(imageFile => {
        const imagePath = path.join('uploads', 'MokatabatWaredaInternal', imageFile);
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      });
    }

    // حذف السجل من قاعدة البيانات
    await mokatabatWaredaInternal.destroy();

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


const getImagesOfMokatabatWaredaInternal = async (req, res) => {
    const { id } = req.params;

    try {
        const record = await MokatabatWardaInternal.findOne({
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
    createMokatabatWaredaInternal,
    getAllMokatabatWaredaInternal,
    deleteMokatabatWaredaInternal,
    getImagesOfMokatabatWaredaInternal
}