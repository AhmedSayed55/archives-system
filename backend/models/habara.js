const HabaraTypeEnum = require("../Enums/habaraType");


module.exports = (db, type) => {
    return db.define(
        "habara",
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
                    HabaraTypeEnum.BLACK,
                    HabaraTypeEnum.BLUE,
                    HabaraTypeEnum.RED,
                    HabaraTypeEnum.YELLOW,
                    HabaraTypeEnum.G2055,
                    HabaraTypeEnum.G3005,
                    HabaraTypeEnum.G3015,
                    HabaraTypeEnum.G3320,
                    HabaraTypeEnum.G4318,
                    HabaraTypeEnum.G5722
                ],
                allowNull: false,
                validate: {
                    notNull: { msg: "habara type is required" },
                    isIn: {
                        args: [
                            [
                                HabaraTypeEnum.BLACK,
                                HabaraTypeEnum.BLUE,
                                HabaraTypeEnum.RED,
                                HabaraTypeEnum.YELLOW,
                                HabaraTypeEnum.G2055,
                                HabaraTypeEnum.G3005,
                                HabaraTypeEnum.G3015,
                                HabaraTypeEnum.G3320,
                                HabaraTypeEnum.G4318,
                                HabaraTypeEnum.G5722
                            ],
                        ],
                        msg: `Habara type must be one of the avalable types'`,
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
