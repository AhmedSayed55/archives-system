const { getAll , updatePaperNumberPlus, updatePaperNumberMinus } = require("../controllers/papers1.controller");
const verifyToken = require("../middlewares/token-verify");
const router = require("express").Router();

router.use(verifyToken);

router.route('')
    .get(
        getAll
);

router.route('/PaperPlus')
    .put(
        updatePaperNumberPlus
);

router.route('/PaperMinus')
    .put(
        updatePaperNumberMinus
);

module.exports = router;