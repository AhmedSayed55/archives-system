module.exports = (db, type) => {
    return db.define(
        "HabaraYellowtype",
        {
            id: {
                type: type.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false,
            },
            total: {
                type: type.INTEGER,
                allowNull: false,
                validate: {
                    min: 0, // ✅ لا يقل عن صفر
                },
            },
            geded: {
                type: type.INTEGER,
                allowNull: false,
                validate: {
                    min: 0,
                },
            },
            momtaleaa: {
                type: type.INTEGER,
                allowNull: false,
                validate: {
                    min: 0,
                },
            },
            fargha: {
                type: type.INTEGER,
                allowNull: false,
                validate: {
                    min: 0,
                },
            },
            warsha: {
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
