const { createHesabSanf, getAllHesabSanf, deleteHesabElSanf } = require("../controllers/hesabElsanf.controller");
const verifyToken = require("../middlewares/token-verify");
const router = require("express").Router();
const upload = require("../middlewares/uploadMorfak")

const multerErrorHandler = (err, req, res, next) => {
    if (err && err.errors) {
        // If it's a validation error, format the response
        return res.status(err.statusCode || 400).json({
            message: "Validation Error",
            errors: err.errors,
            statusCode: err.statusCode || 400,
            statusText: "Error"
        });
    }
    next(err);
};

router.use(verifyToken);


router.route('')
    .post(
        upload.single("hesab_attachment"),
        createHesabSanf
    )
    .get(
        getAllHesabSanf
    );


router.route('/:id')
    .delete(
        deleteHesabElSanf
    );

router.use(multerErrorHandler);

module.exports = router;