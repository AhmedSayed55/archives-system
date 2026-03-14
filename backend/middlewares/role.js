const appError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText");

// Middleware to check if the user's role is in the allowed roles array
const role = (allowedRoles) => {
  return (req, res, next) => {
    const user = req.user;
    if (!allowedRoles.includes(user.role)) {
      const error = appError.create(
        "Unauthorized Access!",
        401,
        httpStatusText.FAIL
      );
      return res.status(401).json(error);
    }
    next();
  };
};

module.exports = role;
