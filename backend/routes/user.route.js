const { getAllUsers, updateUser, deleteUser, createUser, getUserById } = require("../controllers/user.controller");
const verifyToken = require("../middlewares/token-verify");
const role = require("../middlewares/role")
const RoleEnum = require("../Enums/role")
const router = require("express").Router();

router.use(verifyToken);

router.route('')
    .post(
        role(RoleEnum.ADMIN),
        createUser
    )
    .get(
        role(RoleEnum.ADMIN),
        getAllUsers
    );

router.route('/:id')
    .put(
        role(RoleEnum.ADMIN),
        updateUser
    ).delete(
        role(RoleEnum.ADMIN),
        deleteUser
    )
    
router.route('/users/:id')
    .get(
        role(RoleEnum.ADMIN),
        getUserById
    )

module.exports = router;