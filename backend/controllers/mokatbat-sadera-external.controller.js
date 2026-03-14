const { where } = require("sequelize");
const { MokatabatSaderaExternal } = require("../models");
const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");
const fs = require('fs');
const path = require('path');


// const createMokatabatSaderaExternal = async (req, res) => {
//     const userId = req.user.id;
//     const { code, topic, date, elGehaElSaderLaha, elGehaElMorsalMenha } = req.body;

//     // Default attachment file path
//     const image = req.file ? req.file.filename : "default.png";
//     const filePdf = req.file ? req.file.filename : "default.pdf";
//     try {

//         // Create the financial transaction
//         const mokatabatSaderaExternal = await MokatabatSaderaExternal.create({
//             code,
//             topic,
//             date,
//             elGehaElSaderLaha,
//             elGehaElMorsalMenha,
//             image:image,
//             filePdf:filePdf,
//             userId,
//         });

//         return res.status(201).json({
//             message: "mokatabatSaderaExternal created successfully",
//             data: mokatabatSaderaExternal,
//             image:`${req.protocol}://${req.get('host')}/${image}`,
//             file: `${req.protocol}://${req.get('host')}/${filePdf}`
//         });
//     } catch (error) {
//         console.error("Error creating mokatabatSaderaExternal:", error);
//         return res.status(500).json({
//             error: "An error occurred while creating mokatabatSaderaExternal",
//         });
//     }
// };


const createMokatabatSaderaExternal = async (req, res) => {
    const userId = req.user.id;
    const { code, topic, date, elGehaElSaderLaha, elGehaElMorsalMenha } = req.body;

    const imageFiles = req.files?.image || [];
    const pdfFile = req.files?.filePdf?.[0];

    const imageFilenames = imageFiles.length
        ? imageFiles.map(file => file.filename)
        : null;

    const filePdf = pdfFile ? pdfFile.filename : null;

    try {
        // Create the document
        const mokatabatSaderaExternal = await MokatabatSaderaExternal.create({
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
            message: "mokatabatSaderaExternal created successfully",
            data: mokatabatSaderaExternal,
            images:imageFilenames != null ?  imageFilenames.map(name => `${req.protocol}://${req.get('host')}/${name}`):null,
            file: `${req.protocol}://${req.get('host')}/${filePdf}`
        });
    } catch (error) {
        console.error("Error creating mokatabatSaderaExternal:", error);
        return res.status(500).json({
            error: "An error occurred while creating mokatabatSaderaExternal",
        });
    }
};





const getAllMokatabatSaderaExternal = async (req, res) => {
    try {
        // Find all records where userId matches the logged-in user's id
        const mokatabat = await MokatabatSaderaExternal.findAll({
            where: { userId: req.user.id }
        });


        // // Loop through each record and modify the hesab_attachment field
        // const updatedMokatabatSaderaExternal = mokatabatSaderaExternal.map((item) => {
        //     // Modify the hesab_attachment to include the full URL
        //     const imageUrl = `${req.protocol}://${req.get('host')}/${item.image.trim()}`;
        //     const fileUrl = `${req.protocol}://${req.get('host')}/${item.filePdf.trim()}`;
        //     return { ...item.dataValues, filePdf: fileUrl , image: imageUrl }; // Return updated record
        // });

        const updated = mokatabat.map((item) => {
            const imageArray = JSON.parse(item.image || "[]");
            const imageUrls = imageArray ? imageArray.map(filename => `${req.protocol}://${req.get('host')}/${filename}`) : null;
            const fileUrl = item.filePdf != null ? `${req.protocol}://${req.get('host')}/${item.filePdf}` : null;
            return { ...item.dataValues, image: imageUrls, filePdf: fileUrl };
        });

        return res.status(200).json({
            message: "MokatabatSaderaExternal records retrieved successfully.",
            data: updated
        });

    } catch (error) {
        console.error("Error retrieving MokatabatSaderaExternal records:", error);
        return res.status(500).json({
            error: "An error occurred while retrieving MokatabatSaderaExternal records.",
        });
    }
};

// const deleteMokatabatSaderaExternal = async (req, res) => {
//     const { id } = req.params;

//     try {
//         // Find the record by ID
//         const mokatabatSaderaExternal = await MokatabatSaderaExternal.findOne({
//             where: { id: id, userId: req.user.id }
//         });

//         if (!mokatabatSaderaExternal) {
//             return res.status(404).json({
//                 error: "hesabElSanf record not found."
//             });
//         }

//         if (mokatabatSaderaExternal.filePdf != "default.pdf") {
//             // Get the attachment file path
//             const filePath = path.join('uploads', "MokatabatSaderaExternal", mokatabatSaderaExternal.filePdf); // Adjust path as needed

//             // Delete the file if it exists
//             if (fs.existsSync(filePath)) {
//                 fs.unlinkSync(filePath);
//             }
//         }

//         if (mokatabatSaderaExternal.image != "default.pdf") {
//             // Get the attachment file path
//             const filePath = path.join('uploads', "MokatabatSaderaExternal", mokatabatSaderaExternal.image); // Adjust path as needed

//             // Delete the file if it exists
//             if (fs.existsSync(filePath)) {
//                 fs.unlinkSync(filePath);
//             }
//         }

//         // Delete the record from the database
//         await mokatabatSaderaExternal.destroy();

//         return res.status(200).json({
//             message: "mokatabatSaderaExternal record and its attachment deleted successfully."
//         });
//     } catch (error) {
//         console.error("Error deleting mokatabatSaderaExternal record:", error);
//         return res.status(500).json({
//             error: "An error occurred while deleting the mokatabatSaderaExternal record."
//         });
//     }
// };

const deleteMokatabatSaderaExternal = async (req, res) => {
    const { id } = req.params;

    try {
        const mokatabatSaderaExternal = await MokatabatSaderaExternal.findOne({
            where: { id: id, userId: req.user.id }
        });

        if (!mokatabatSaderaExternal) {
            return res.status(404).json({
                error: "لم يتم العثور على المكاتبة."
            });
        }

        // حذف ملف PDF إذا لم يكن هو الافتراضي
        if (mokatabatSaderaExternal.filePdf && mokatabatSaderaExternal.filePdf !== "default.pdf") {
            const pdfPath = path.join('uploads', 'MokatabatSaderaExternal', mokatabatSaderaExternal.filePdf);
            if (fs.existsSync(pdfPath)) {
                fs.unlinkSync(pdfPath);
            }
        }

        // حذف الصور الموجودة في imagePaths (إن وجدت)
        if (Array.isArray(mokatabatSaderaExternal.image)) {
            mokatabatSaderaExternal.image.forEach(imageFile => {
                const imagePath = path.join('uploads', 'MokatabatSaderaExternal', imageFile);
                if (fs.existsSync(imagePath)) {
                    fs.unlinkSync(imagePath);
                }
            });
        }

        // حذف السجل من قاعدة البيانات
        await mokatabatSaderaExternal.destroy();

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

const getImagesOfMokatabatSaderaExternal = async (req, res) => {
    const { id } = req.params;

    try {
        const record = await MokatabatSaderaExternal.findOne({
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
    createMokatabatSaderaExternal,
    getAllMokatabatSaderaExternal,
    deleteMokatabatSaderaExternal,
    getImagesOfMokatabatSaderaExternal
}