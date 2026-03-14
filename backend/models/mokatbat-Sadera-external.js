const maokefElSarfEnum = require("../Enums/maokefElSarf");

module.exports = (db, type) => {
    return db.define(
        "mokatabat-sadera-external",
        {
            id: {
                type: type.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false,
            },
            code:{
                type: type.STRING,
                allowNull: false,
            },
            topic:{
                type: type.STRING,
                allowNull: false,
            },
            date: {
                type: type.DATEONLY,
                allowNull: false,
                validate: {
                  isDate: { msg: "date Must be a valid date" },
                },
            },
            elGehaElSaderLaha:{
                type: type.STRING,
                allowNull: false,
            },
            elGehaElMorsalMenha:{
                type: type.STRING,
                allowNull: false,
            },
            image: {
                type: type.TEXT,
                allowNull: true,
            },
            filePdf: {  // Add this field to your model
                type: type.STRING,
                allowNull: true,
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
