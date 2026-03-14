const { where } = require("sequelize");
const { ElohdaElKamlaKiada } = require("../models");
const appError = require("../utils/appError");
const httpStatusText = require( "../utils/httpStatusText" );
const MaokefElSarfEnum = require("../Enums/maokefElSarf");
const fs = require('fs');
const path = require('path');

const createElOhdaElKamla = async (req, res) => {
    const userId = req.user.id;
    const { maalomat_Elnezam, halet_eletesal, moasafat_elgehaz, tasalsoly, mosalsal_khas, maokefElSarf, type, location, brand, elfaraa_elkhas, elmaokef_men_elohda, elmodel } = req.body;

    // Default attachment file path
    const attachment = req.file ? req.file.filename : "default.pdf";

    console.log(attachment);
    
    try {

        // Create the financial transaction
        const createElOhdaElKamla = await ElohdaElKamlaKiada.create({
            maalomat_Elnezam,
            halet_eletesal,
            moasafat_elgehaz,
            tasalsoly,
            mosalsal_khas,
            maokefElSarf,
            type,
            location,
            brand,
            elfaraa_elkhas, 
            elmaokef_men_elohda, 
            elmodel,
            attachment: attachment,
            userId
        });

        return res.status(201).json({
            message: "elohda elkamla created created successfully",
            data: createElOhdaElKamla,
            file: `${req.protocol}://${req.get('host')}/${attachment}`
        });
    } catch (error) {
        console.error("Error creating hesabSanf:", error);
        return res.status(500).json({
            error: "An error occurred while creating hesabSanf",
        });
    }
};


const getAllElOhdaElKamlKiada = async (req, res) => {
    try {
        // Find all records where userId matches the logged-in user's id
        const elOhdaElKamlKiada = await ElohdaElKamlaKiada.findAll({
            where: { userId: req.user.id }
        });

        // Loop through each record and modify the hesab_attachment field
        const updatedelOhdaElKamlKiada = elOhdaElKamlKiada.map((item) => {
            // Modify the attachment to include the full URL
            const fileUrl = `${req.protocol}://${req.get('host')}/${item.attachment.trim()}`;
            return { ...item.dataValues, attachment: fileUrl }; // Return updated record
        });

        return res.status(200).json({
            message: "ElOhdaElKamlKiada records retrieved successfully.",
            data: updatedelOhdaElKamlKiada
        });

    } catch (error) {
        console.error("Error retrieving ElOhdaElKamlKiada records:", error);
        return res.status(500).json({
            error: "An error occurred while retrieving ElOhdaElKamlKiada records.",
        });
    }
};

const getAllElOhdaElKamlKiadaMoshtarayat = async (req, res) => {
    try {
        // Find all records where userId matches the logged-in user's id
        const elOhdaElKamlKiada = await ElohdaElKamlaKiada.findAll({
            where: { 
                userId: req.user.id ,
                maokefElSarf: MaokefElSarfEnum.MOSHTARAYAT
            }
        });

        // Loop through each record and modify the hesab_attachment field
        const updatedelOhdaElKamlKiada = elOhdaElKamlKiada.map((item) => {
            // Modify the attachment to include the full URL
            const fileUrl = `${req.protocol}://${req.get('host')}/${item.attachment.trim()}`;
            return { ...item.dataValues, attachment: fileUrl }; // Return updated record
        });

        return res.status(200).json({
            message: "ElOhdaElKamlKiada moshtarayat records retrieved successfully.",
            data: updatedelOhdaElKamlKiada
        });

    } catch (error) {
        console.error("Error retrieving ElOhdaElKamlKiada records:", error);
        return res.status(500).json({
            error: "An error occurred while retrieving ElOhdaElKamlKiada records.",
        });
    }
};


const getAllElOhdaElKamlKiadaHesabSanf = async (req, res) => {
    try {
        // Find all records where userId matches the logged-in user's id
        const elOhdaElKamlKiada = await ElohdaElKamlaKiada.findAll({
            where: { 
                userId: req.user.id ,
                maokefElSarf: MaokefElSarfEnum.HESABSANF
            }
        });

        // Loop through each record and modify the hesab_attachment field
        const updatedelOhdaElKamlKiada = elOhdaElKamlKiada.map((item) => {
            // Modify the attachment to include the full URL
            const fileUrl = `${req.protocol}://${req.get('host')}/${item.attachment.trim()}`;
            return { ...item.dataValues, attachment: fileUrl }; // Return updated record
        });

        return res.status(200).json({
            message: "ElOhdaElKamlKiada hesab sanf records retrieved successfully.",
            data: updatedelOhdaElKamlKiada
        });

    } catch (error) {
        console.error("Error retrieving ElOhdaElKamlKiada records:", error);
        return res.status(500).json({
            error: "An error occurred while retrieving ElOhdaElKamlKiada records.",
        });
    }
};

const deleteElOhdaElKamla = async (req, res) => {
    const { id } = req.params;

    try {
        // Find the record by ID
        const elOhdaElKamla = await ElohdaElKamlaKiada.findOne({
            where: { id: id, userId: req.user.id }
        });

        if (!elOhdaElKamla) {
            return res.status(404).json({
                error: "ElOhdaElKamla record not found."
            });
        }

        if (elOhdaElKamla.attachment != "default.pdf") {
            // Get the attachment file path
            const filePath = path.join('uploads', "ElOhdaElKamlKiada", elOhdaElKamla.attachment); // Adjust path as needed

            // Delete the file if it exists
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }
        
        // Delete the record from the database
        await elOhdaElKamla.destroy();

        return res.status(200).json({
            message: "ElOhdaElKamla record and its attachment deleted successfully."
        });
    } catch (error) {
        console.error("Error deleting ElOhdaElKamla record:", error);
        return res.status(500).json({
            error: "An error occurred while deleting the ElOhdaElKamla record."
        });
    }
};


module.exports = {
    createElOhdaElKamla,
    getAllElOhdaElKamlKiada,
    getAllElOhdaElKamlKiadaMoshtarayat,
    getAllElOhdaElKamlKiadaHesabSanf,
    deleteElOhdaElKamla
}