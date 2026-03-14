const maokefElSarfEnum = require("../Enums/maokefElSarf");

module.exports = (db, type) => {
    return db.define(
        "elohda-elkamla-Strategy",
        {
            id: {
                type: type.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false,
            },
            attachment: {
                type: type.STRING,
                allowNull: false,
            },
            maalomat_Elnezam: {
                type: type.STRING,
                allowNull: false,
            },
            halet_eletesal: {
                type: type.STRING,
                allowNull: false,
            },
            moasafat_elgehaz: {
                type: type.STRING,
                allowNull: false,
            },
            tasalsoly: {
                type: type.STRING,
                allowNull: false,
            },
            mosalsal_khas: {
                type: type.STRING,
                allowNull: false,
            },
            maokefElSarf: {
                type: type.ENUM,
                values: [
                    maokefElSarfEnum.HESABSANF,
                    maokefElSarfEnum.MOSHTARAYAT
                ],
                allowNull: false,
                validate: {
                    notNull: { msg: "maokef elSarf is required" },
                    isIn: {
                        args: [
                            [
                                maokefElSarfEnum.HESABSANF,
                                maokefElSarfEnum.MOSHTARAYAT
                            ],
                        ],
                        msg: `Role must be one of '${maokefElSarfEnum.HESABSANF}' or '${maokefElSarfEnum.MOSHTARAYAT}'`,
                    },
                },
            },
            type:{
                type: type.STRING,
                allowNull: false,
            },
            location:{
                type: type.STRING,
                allowNull: false,
            },
            brand:{
                type: type.STRING,
                allowNull: false,
            },
            elfaraa_elkhas:{
                type: type.STRING,
                allowNull: false,
            },
            elmaokef_men_elohda:{
                type: type.STRING,
                allowNull: false,
            },
            elmodel:{
                type: type.STRING,
                allowNull: false,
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
