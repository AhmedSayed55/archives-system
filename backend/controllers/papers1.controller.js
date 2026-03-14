const { paper1 } = require("../models/");
const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");


const getAll = async (req, res) => {
    try {
        const papers = await paper1.findAll();
        return res.json({ status: httpStatusText.SUCCESS, papers });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const updatePaperNumberPlus = async (req, res) => {
    const id  = 1; 

    try {
        const papers = await paper1.findByPk(id);

        if (!papers) {
            const error = appError.create('an error happened', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        papers.number = (papers.number || 0) + 1;

        await papers.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'papers updated successfully',
            papers
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};


const updatePaperNumberMinus = async (req, res) => {
    const id  = 1; 

    try {
        const papers = await paper1.findByPk(id);

        if (!papers) {
            const error = appError.create('an error happened', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        papers.number = (papers.number || 0) - 1;

        await papers.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'papers updated successfully',
            papers
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

module.exports = {
    getAll,
    updatePaperNumberPlus,
    updatePaperNumberMinus
};
