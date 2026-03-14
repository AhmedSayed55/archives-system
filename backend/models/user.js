const roleEnum = require( "../Enums/role" );

module.exports = ( db, type ) =>
{
  return db.define(
    "users",
    {
      id: {
        type: type.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      userName: {
        type: type.STRING,
        allowNull: false,
      },
      password: {
        type: type.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Password is required" },
          len: {
            args: [ 6, 100 ],
            msg: "Password must be at least 4 characters",
          },
        },
      },
      role: {
        type: type.ENUM,
        values: [
          roleEnum.ADMIN,
          roleEnum.MEMBER,
        ],
        allowNull: false,
        validate: {
          notNull: { msg: "Role is required" },
          isIn: {
            args: [
              [
                roleEnum.ADMIN,
                roleEnum.MEMBER,
              ],
            ],
            msg: `Role must be one of '${ roleEnum.ADMIN }' or '${ roleEnum.MEMBER }'`,
          },
        },
      },
    },
    {
      timestamps: true,
    }
  );
};
