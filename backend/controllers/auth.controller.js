const { User } = require( "../models/" );
const appError = require( "../utils/appError" );
const httpStatusText = require( "../utils/httpStatusText" );
const generateJwt = require( "../utils/generateJwt" );


const login = async (req, res) => {
    try {
        const user = await User.findOne({ where: { userName: req.body.userName } });
        
        if (!user) {
            const error = appError.create("Invalid credentials, please try again", 401, httpStatusText.NOT_FOUND);
            return res.status(401).json(error);
        }

        if (user.password !== req.body.password) { 
            const error = appError.create("Invalid credentials, please try again", 401, httpStatusText.NOT_FOUND);
            return res.status(401).json(error);
        }

        const token = await generateJwt({
            id: user.id,
            userName: user.userName,
            role: user.role,
        });

        return res.json({ status: httpStatusText.SUCCESS, token });

    } catch (err) {
        const error = appError.create(err.message, 500, httpStatusText.ERROR);
        return res.status(500).json(error);
    }
};

module.exports = {
    login,
};
