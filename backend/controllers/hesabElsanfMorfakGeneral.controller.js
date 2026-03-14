const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");
const { hesabElSanfMorfakGeneral } = require("../models");
const fs = require("fs").promises;



const uploadMorfak = async (req, res) => {
    const data = req.body;
    try {
        // Handle file or default
        if (!req.file) {
            data.url = "default.pdf";
        } else {
            data.url = req.file.filename;
        }
        
        data.userId = req.user.id;
        
        // Count existing records for this user
        const recordCount = await hesabElSanfMorfakGeneral.count({
            where: { userId: req.user.id }
        });
        
        
        if (recordCount > 0) {
            // Delete existing records for this user
            await hesabElSanfMorfakGeneral.destroy({
                where: { userId: req.user.id }
            });
        }
        
        // Add the new record
        const document = await hesabElSanfMorfakGeneral.create(data);
        
        res.status(201).json({
            message: "Document uploaded",
            document,
            file: `${req.protocol}://${req.get('host')}/${data.url}`
        });
        
    } catch (err) {
        const error = appError.create(err.message, err.code || 500, err);
        res.status(error.code || 500).json({ error: error.message });
    }
};


const getAllMorfak = async (req, res) => {
    try {
        const documents = await hesabElSanfMorfakGeneral.findAll({
            where: { userId: req.user.id }
        });

        const document = documents[0]; // Get the first (and only) document
        const fileUrl = `${req.protocol}://${req.get('host')}/${document.url}`;

        res.status(200).json({
            message: "Document fetched successfully",
            document,
            file: fileUrl
        });
    } catch (err) {
        const error = appError.create(err.message, err.code || 500, err);
        res.status(error.code || 500).json({ error: error.message });
    }
};


module.exports = {
    uploadMorfak,
    getAllMorfak
};