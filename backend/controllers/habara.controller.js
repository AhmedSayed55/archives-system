const { where } = require("sequelize");
const { Habara } = require("../models");
const appError = require("../utils/appError");
const httpStatusText = require( "../utils/httpStatusText" );

const createHabara = async (req, res) => {
    const userId = req.user.id;
    const {name} = req.body;
    
    try {
        const habara = await Habara.create({
            name,
            userId
        });
        return res.status(201).json({
            message: "habara created successfully",
            data: habara,
        });
    } catch (error) {
        console.error("Error creating habara:", error);
        return res.status(500).json({
            error: "An error occurred while creating habara",
        });
    }
};


const getAllHabara = async (req, res) => {
    try {
        const habaras = await Habara.findAll({
            where: { userId: req.user.id }
        });

        return res.status(200).json({
            message: "habara records retrieved successfully.",
            data: habaras
        });

    } catch (error) {
        console.error("Error retrieving habara records:", error);
        return res.status(500).json({
            error: "An error occurred while retrieving habara records.",
        });
    }
};

const deleteHabara = async (req, res) => {
    const { id } = req.params;

    try {
        // Find the record by ID
        const habara = await Habara.findOne({
            where: { id: id, userId: req.user.id }
        });

        if (!habara) {
            return res.status(404).json({
                error: "habara record not found."
            });
        }
        await habara.destroy();

        return res.status(200).json({
            message: "habara record deleted successfully."
        });
    } catch (error) {
        console.error("Error deleting habara record:", error);
        return res.status(500).json({
            error: "An error occurred while deleting the habara record."
        });
    }
};


module.exports={
    createHabara,
    getAllHabara,
    deleteHabara
}