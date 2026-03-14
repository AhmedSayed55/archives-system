const { createElOhdaElKamla, getAllElOhdaElKamlKiada, getAllElOhdaElKamlKiadaHesabSanf, getAllElOhdaElKamlKiadaMoshtarayat, deleteElOhdaElKamla} = require( "../controllers/ElOhdaElkamlaElKiada.controller" );
const verifyToken = require( "../middlewares/token-verify" );
const router = require( "express" ).Router();
const upload = require("../middlewares/uploadMorfakElOhdaKamlaKiada")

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
        getAllElOhdaElKamlKiada
);

router.route('/HesabSanf')
    .get(
        getAllElOhdaElKamlKiadaHesabSanf
);
router.route('/Moshtarayat')
    .get(
        getAllElOhdaElKamlKiadaMoshtarayat
);

router.route("/:id")
    .delete(
        deleteElOhdaElKamla
    );

router.use( multerErrorHandler );

module.exports = router;