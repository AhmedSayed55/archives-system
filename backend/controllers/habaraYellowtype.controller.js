const { HabaraYellowtype } = require("../models");
const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");


const getAll = async (req, res) => {
    try {
        const habaras = await HabaraYellowtype.findAll();
        return res.json({ status: httpStatusText.SUCCESS, habaras });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const updateGdedaplus = async (req, res) => {
    const id  = 1; 

    try {
        const habara = await HabaraYellowtype.findByPk(id);

        if (!habara) {
            const error = appError.create('an error happened', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        habara.geded = (habara.geded || 0) + 1;
        habara.total = (habara.total || 0) + 1;

        await habara.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'habara updated successfully',
            habara
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const updateGdedaMinus = async (req, res) => {
    const id  = 1; 

    try {
        const habara = await HabaraYellowtype.findByPk(id);

        if (!habara) {
            const error = appError.create('an error happened', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        habara.geded = (habara.geded || 0) - 1;
        habara.momtaleaa = (habara.momtaleaa || 0) + 1;

        await habara.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'habara updated successfully',
            habara
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const updateMomtaleaaPlus = async (req, res) => {
    const id  = 1; 

    try {
        const habara = await HabaraYellowtype.findByPk(id);

        if (!habara) {
            const error = appError.create('an error happened', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        habara.momtaleaa = (habara.momtaleaa || 0) + 1;
        habara.geded = (habara.geded || 0) - 1;

        await habara.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'habara updated successfully',
            habara
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const updateMomtaleaaMinus = async (req, res) => {
    const id  = 1; 

    try {
        const habara = await HabaraYellowtype.findByPk(id);

        if (!habara) {
            const error = appError.create('an error happened', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        habara.momtaleaa = (habara.momtaleaa || 0) - 1;
        habara.fargha = (habara.fargha || 0) + 1;

        await habara.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'habara updated successfully',
            habara
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const updateFarghaPlus = async (req, res) => {
    const id  = 1; 

    try {
        const habara = await HabaraYellowtype.findByPk(id);

        if (!habara) {
            const error = appError.create('an error happened', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        habara.fargha = (habara.fargha || 0) + 1;
        habara.momtaleaa = (habara.momtaleaa || 0) - 1;

        await habara.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'habara updated successfully',
            habara
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const updateFarghaMinus = async (req, res) => {
    const id  = 1; 

    try {
        const habara = await HabaraYellowtype.findByPk(id);

        if (!habara) {
            const error = appError.create('an error happened', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        habara.fargha = (habara.fargha || 0) - 1;
        habara.warsha = (habara.warsha || 0) + 1;

        await habara.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'habara updated successfully',
            habara
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const updateWarshaPlus = async (req, res) => {
    const id  = 1; 

    try {
        const habara = await HabaraYellowtype.findByPk(id);

        if (!habara) {
            const error = appError.create('an error happened', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        habara.warsha = (habara.warsha || 0) + 1;
        habara.fargha = (habara.fargha || 0) - 1;

        await habara.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'habara updated successfully',
            habara
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const updateWarshaMinus = async (req, res) => {
    const id  = 1; 

    try {
        const habara = await HabaraYellowtype.findByPk(id);

        if (!habara) {
            const error = appError.create('an error happened', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        habara.warsha = (habara.warsha || 0) - 1;
        habara.momtaleaa = (habara.momtaleaa || 0) + 1;

        await habara.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'habara updated successfully',
            habara
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

module.exports = {
    getAll,
    updateGdedaplus,
    updateGdedaMinus,
    updateMomtaleaaPlus,
    updateMomtaleaaMinus,
    updateFarghaPlus,
    updateFarghaMinus,
    updateWarshaPlus,
    updateWarshaMinus
};
