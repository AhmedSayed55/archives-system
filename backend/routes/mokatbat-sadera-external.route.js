const {createMokatabatSaderaExternal, getAllMokatabatSaderaExternal, deleteMokatabatSaderaExternal, getImagesOfMokatabatSaderaExternal} = require("../controllers/mokatbat-sadera-external.controller");
const verifyToken = require("../middlewares/token-verify");
const router = require("express").Router();
const upload = require("../middlewares/uploadMokatabatSaderaExternal"); // Import the multer middleware

router.use(verifyToken);

router.route('')
    .post(
        upload.fields([
            { name: 'image', maxCount: 100 },
            { name: 'filePdf', maxCount: 1 }
        ]),
        createMokatabatSaderaExternal
    )
    .get(
        getAllMokatabatSaderaExternal
    );

router.route('/:id')
    .delete(
        deleteMokatabatSaderaExternal
    ).get(
        getImagesOfMokatabatSaderaExternal
    )

module.exports = router;