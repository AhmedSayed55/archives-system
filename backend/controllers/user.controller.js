const { User } = require("../models/");
const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");


const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        return res.json({ status: httpStatusText.SUCCESS, users });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};


const updateUser = async (req, res) => {
    const { id } = req.params; 
    const { userName, password, role } = req.body;

    try {
        const user = await User.findByPk(id);

        if (!user) {
            const error = appError.create('User not found', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        user.userName = userName || user.userName;  
        user.password = password || user.password;
        user.role = role || user.role;

        await user.save();

        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'User updated successfully',
            user
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};


const deleteUser = async (req, res) => {
    const { id } = req.params; 

    try {
        const user = await User.findByPk(id);
        if (!user) {
            const error = appError.create('User not found', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }
        await user.destroy();
        return res.json({
            status: httpStatusText.SUCCESS,
            message: 'User deleted successfully'
        });
    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const createUser = async (req, res) => {
    const { userName, role, password } = req.body;

    try {
        // Validate input
        if (!userName || !role || !password) {
            const error = appError.create('Name, role, and password are required', 400, httpStatusText.ERROR);
            return res.status(400).json(error);
        }

        const existingUser = await User.findOne({ where: { userName } });
        if (existingUser) {
            const error = appError.create('user name already in use', 400, httpStatusText.ERROR);
            return res.status(400).json(error);
        }

        // Create new user
        const newUser = await User.create({
            userName,
            role,
            password
        });

        return res.status(201).json({
            status: httpStatusText.SUCCESS,
            message: 'User created successfully',
            user: newUser
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

const getUserById = async (req, res) => {
    const { id } = req.params;

    try {
        const user = await User.findByPk(id);

        if (!user) {
            const error = appError.create('User not found', 404, httpStatusText.ERROR);
            return res.status(404).json(error);
        }

        return res.json({
            status: httpStatusText.SUCCESS,
            user,
        });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};



module.exports = {
    getAllUsers,
    updateUser,
    deleteUser,
    createUser,
    getUserById
};
