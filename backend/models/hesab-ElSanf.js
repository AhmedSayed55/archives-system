
module.exports = (db, type) => {
    return db.define(
        "hesab-elsanf",
        {
            id: {
                type: type.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false,
            },
            serial: {
                type: type.STRING,
                allowNull: false,
            },
            name: {
                type: type.STRING,
                allowNull: false,
            },
            hesab_attachment: {
                type: type.STRING,
                allowNull: false,
            },
            safha_dafter: {
                type: type.STRING,
                allowNull: false,
            },
            ohda_remaining: {
                type: type.STRING,
                allowNull: false,
            },
            elHala: {
                type: type.STRING,
                allowNull: false,
            },
            elSanf: {
                type: type.STRING,
                allowNull: false,
            },
            elMaogoud:{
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
