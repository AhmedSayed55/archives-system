const { getAll , updateGdedaplus, updateGdedaMinus , updateMomtaleaaPlus, updateMomtaleaaMinus , updateFarghaPlus, updateFarghaMinus, updateWarshaMinus, updateWarshaPlus} = require("../controllers/habaraYellowtype.controller");
const verifyToken = require("../middlewares/token-verify");
const router = require("express").Router();

router.use(verifyToken);

router.route('')
    .get(
        getAll
);

router.route('/gededPlus')
    .put(
        updateGdedaplus
);

router.route('/gededMinus')
    .put(
        updateGdedaMinus
);

router.route('/momtaleaaPlus')
    .put(
        updateMomtaleaaPlus
);

router.route('/momtaleaaMinus')
    .put(
        updateMomtaleaaMinus
);

router.route('/farghaPlus')
    .put(
        updateFarghaPlus
);

router.route('/farghaMinus')
    .put(
        updateFarghaMinus
);

router.route('/warshaPlus')
    .put(
        updateWarshaPlus
);
router.route('/warshaMinus')
    .put(
        updateWarshaMinus
);


module.exports = router;