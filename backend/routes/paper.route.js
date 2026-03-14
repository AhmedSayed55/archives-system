const { createPaper, deletePaper , getAllPaper} = require("../controllers/paper.controller");
const verifyToken = require("../middlewares/token-verify");
const router = require("express").Router();


router.use(verifyToken);


router.route('')
    .post(
        createPaper
    )
    .get(
        getAllPaper
    );


router.route('/:id')
    .delete(
        deletePaper
    );


module.exports = router;