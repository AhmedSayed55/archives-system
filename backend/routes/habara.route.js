const { createHabara , getAllHabara, deleteHabara} = require("../controllers/habara.controller");
const verifyToken = require("../middlewares/token-verify");
const router = require("express").Router();
const upload = require("../middlewares/uploadMorfak")


router.use(verifyToken);


router.route('')
    .post(
        createHabara
    )
    .get(
        getAllHabara
    );


router.route('/:id')
    .delete(
        deleteHabara
    );


module.exports = router;