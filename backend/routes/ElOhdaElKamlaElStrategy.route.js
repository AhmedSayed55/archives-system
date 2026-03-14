const { createElOhdaElKamla, getAllElOhdaElKamlStrategy, getAllElOhdaElKamlStrategyMoshtarayat, getAllElOhdaElKamlKiadaHesabSanf, deleteElOhdaElKamla } = require( "../controllers/ElOhdaElkamlaElStrategy.controller" );
const verifyToken = require( "../middlewares/token-verify" );
const router = require( "express" ).Router();
const upload = require("../middlewares/uploadMorfakElOhdaKamlaStrategy")

const multerErrorHandler = ( err, req, res, next ) =>
{
    if ( err && err.errors )
    {
        // If it's a validation error, format the response
        return res.status( err.statusCode || 400 ).json( {
            message: "Validation Error",
            errors: err.errors,
            statusCode: err.statusCode || 400,
            statusText: "Error"
        } );
    }
    next( err );
};

router.use( verifyToken );


router.route( '' )
    .post(
        upload.single("attachment"),
        createElOhdaElKamla
    )
    .get(
        getAllElOhdaElKamlStrategy
);

router.route('/HesabSanf')
    .get(
        getAllElOhdaElKamlKiadaHesabSanf
);
router.route('/Moshtarayat')
    .get(
        getAllElOhdaElKamlStrategyMoshtarayat
);

router.route("/:id")
    .delete(
        deleteElOhdaElKamla
);

router.use( multerErrorHandler );

module.exports = router;