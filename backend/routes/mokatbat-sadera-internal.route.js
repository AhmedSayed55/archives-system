const {createMokatabatSaderaInternal, getAllMokatabatSaderaInternal, deleteMokatabatSaderaInternal,getImagesOfMokatabatSaderaInternal} = require("../controllers/mokatbat-sadera-internal.controller");
const verifyToken = require("../middlewares/token-verify");
const router = require("express").Router();
const upload = require("../middlewares/uploadMokatabatSaderaInternal"); // Import the multer middleware

router.use(verifyToken);

router.route('')
    .post(
        upload.fields([
            { name: 'image', maxCount: 100 },
            { name: 'filePdf', maxCount: 1 }
        ]),
        createMokatabatSaderaInternal
    )
    .get(
        getAllMokatabatSaderaInternal
    );

router.route('/:id')
    .delete(
        deleteMokatabatSaderaInternal
    ).get(
        getImagesOfMokatabatSaderaInternal
    )

module.exports = router;