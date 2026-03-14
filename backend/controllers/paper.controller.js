const { where } = require("sequelize");
const { Paper } = require("../models");
const appError = require("../utils/appError");
const httpStatusText = require( "../utils/httpStatusText" );

const createPaper = async (req, res) => {
    const userId = req.user.id;
    const {name} = req.body;
    
    try {
        const paper = await Paper.create({
            name,
            userId
        });
        return res.status(201).json({
            message: "paper created successfully",
            data: paper,
        });
    } catch (error) {
        console.error("Error creating paper:", error);
        return res.status(500).json({
            error: "An error occurred while creating habara",
        });
    }
};


const getAllPaper = async (req, res) => {
    try {
        const papers = await Paper.findAll({
            where: { userId: req.user.id }
        });

        return res.status(200).json({
            message: "papers records retrieved successfully.",
            data: papers
        });

    } catch (error) {
        console.error("Error retrieving papers records:", error);
        return res.status(500).json({
            error: "An error occurred while retrieving papers records.",
        });
    }
};

const deletePaper = async (req, res) => {
    const { id } = req.params;

    try {
        // Find the record by ID
        const paper = await Paper.findOne({
            where: { id: id, userId: req.user.id }
        });

        if (!paper) {
            return res.status(404).json({
                error: "paper record not found."
            });
        }
        await paper.destroy();

        return res.status(200).json({
            message: "paper record deleted successfully."
        });
    } catch (error) {
        console.error("Error deleting paper record:", error);
        return res.status(500).json({
            error: "An error occurred while deleting the paper record."
        });
    }
};


module.exports={
    createPaper,
    getAllPaper,
    deletePaper
}