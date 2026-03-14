const {createMokatabatWaredaExternal, getAllMokatabatWaredaExternal, deleteMokatabatWaredaExternal, getImagesOfMokatabatWaredaExternal} = require("../controllers/mokatbat-wareda-external.controller");
const verifyToken = require("../middlewares/token-verify");
const router = require("express").Router();
const upload = require("../middlewares/uploadMokatabatWaredaExternal"); // Import the multer middleware

router.use(verifyToken);

router.route('')
    .post(
        upload.fields([
            { name: 'image', maxCount: 100 },
            { name: 'filePdf', maxCount: 1 }
        ]),
        createMokatabatWaredaExternal
    )
    .get(
        getAllMokatabatWaredaExternal
    );

router.route('/:id')
    .delete(
        deleteMokatabatWaredaExternal
    ).get(
        getImagesOfMokatabatWaredaExternal
    )

module.exports = router;