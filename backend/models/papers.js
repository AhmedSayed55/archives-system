const PaperTypeEnum = require("../Enums/paperType");


module.exports = (db, type) => {
    return db.define(
        "paper",
        {
            id: {
                type: type.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false,
            },
            name: {
                type: type.ENUM,
                values: [
                    PaperTypeEnum.A4
                ],
                allowNull: false,
                validate: {
                    notNull: { msg: "paper type type is required" },
                    isIn: {
                        args: [
                            [
                                PaperTypeEnum.A4
                            ],
                        ],
                        msg: `paper type must be one of the avalable types'`,
                    },
                },
            },
            userId: {
                type: type.INTEGER,
                allowNull: false,
                references: {
                    model: "users",
                },
                onDelete: "CASCADE",
                onUpdate: "CASCADE",
            }
        },
        {
            timestamps: true,
        }
    );
};
