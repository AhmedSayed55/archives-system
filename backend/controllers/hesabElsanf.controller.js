const { where } = require("sequelize");
const { HesabElSanf } = require("../models");
const appError = require("../utils/appError");
const httpStatusText = require( "../utils/httpStatusText" );
const fs = require('fs');
const path = require('path');


const createHesabSanf = async (req, res) => {
    const userId = req.user.id;
    const { serial, name, safha_dafter, ohda_remaining, elHala, elSanf, elMaogoud } = req.body;

    // Default attachment file path
    const hesab_attachment = req.file ? req.file.filename : "default.pdf";

    console.log(hesab_attachment);
    
    try {

        // Create the financial transaction
        const hesabSanf = await HesabElSanf.create({
            name,
            serial,
            safha_dafter,
            ohda_remaining,
            elHala,
            elSanf,
            hesab_attachment:hesab_attachment,
            elMaogoud,
            userId,
        });

        return res.status(201).json({
            message: "hesabSanf created successfully",
            data: hesabSanf,
            file: `${req.protocol}://${req.get('host')}/${hesab_attachment}`
        });
    } catch (error) {
        console.error("Error creating hesabSanf:", error);
        return res.status(500).json({
            error: "An error occurred while creating hesabSanf",
        });
    }
};


const getAllHesabSanf = async (req, res) => {
    try {
        // Find all records where userId matches the logged-in user's id
        const hesabElSanf = await HesabElSanf.findAll({
            where: { userId: req.user.id }
        });


        // Loop through each record and modify the hesab_attachment field
        const updatedHesabElSanf = hesabElSanf.map((item) => {
            // Modify the hesab_attachment to include the full URL
            const fileUrl = `${req.protocol}://${req.get('host')}/${item.hesab_attachment.trim()}`;
            return { ...item.dataValues, hesab_attachment: fileUrl }; // Return updated record
        });

        return res.status(200).json({
            message: "HesabSanf records retrieved successfully.",
            data: updatedHesabElSanf
        });

    } catch (error) {
        console.error("Error retrieving hesabSanf records:", error);
        return res.status(500).json({
            error: "An error occurred while retrieving hesabSanf records.",
        });
    }
};

const deleteHesabElSanf = async (req, res) => {
    const { id } = req.params;

    try {
        // Find the record by ID
        const hesabElSanf = await HesabElSanf.findOne({
            where: { id: id, userId: req.user.id }
        });

        if (!hesabElSanf) {
            return res.status(404).json({
                error: "hesabElSanf record not found."
            });
        }

        if (hesabElSanf.hesab_attachment != "default.pdf") {
            // Get the attachment file path
            const filePath = path.join('uploads', "hesabElsarfMorfak", hesabElSanf.hesab_attachment); // Adjust path as needed

            // Delete the file if it exists
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }
        // Delete the record from the database
        await hesabElSanf.destroy();

        return res.status(200).json({
            message: "hesabElSanf record and its attachment deleted successfully."
        });
    } catch (error) {
        console.error("Error deleting hesabElSanf record:", error);
        return res.status(500).json({
            error: "An error occurred while deleting the hesabElSanf record."
        });
    }
};


module.exports={
    createHesabSanf,
    getAllHesabSanf,
    deleteHesabElSanf
}