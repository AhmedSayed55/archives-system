
const PaperTypeEnum = require("../Enums/paperType");


module.exports = (db, type) => {
    return db.define(
        "papers1type",
        {
            id: {
                type: type.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false,
            },
            number: {
                type: type.INTEGER,
                allowNull: false,
                validate: {
                    min: 0,
                },
            },
        },
        {
            timestamps: true,
        }
    );
};

