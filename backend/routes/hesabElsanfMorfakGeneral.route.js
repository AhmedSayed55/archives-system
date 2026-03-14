const { uploadMorfak , getAllMorfak} = require( "../controllers/hesabElsanfMorfakGeneral.controller" );
const verifyToken = require( "../middlewares/token-verify" );
const router = require( "express" ).Router();
const upload = require( "../middlewares/uploadGeneralMorfak" );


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
        upload.single( 'url' ),
        uploadMorfak
    )
    .get(
        getAllMorfak
    );

router.use( multerErrorHandler );

module.exports = router;