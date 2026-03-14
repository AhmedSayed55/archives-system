const {createMokatabatWaredaInternal, getAllMokatabatWaredaInternal, deleteMokatabatWaredaInternal, getImagesOfMokatabatWaredaInternal} = require("../controllers/mokatbat-wareda-internal.controller");
const verifyToken = require("../middlewares/token-verify");
const router = require("express").Router();
const upload = require("../middlewares/uploadMokatabatWaredaInternal"); // Import the multer middleware

router.use(verifyToken);

router.route('')
    .post(
        upload.fields([
            { name: 'image', maxCount: 100 },
            { name: 'filePdf', maxCount: 1 }
        ]),
        createMokatabatWaredaInternal
    )
    .get(
        getAllMokatabatWaredaInternal
    );

router.route('/:id')
    .delete(
        deleteMokatabatWaredaInternal
    ).get(
        getImagesOfMokatabatWaredaInternal
    )

module.exports = router;