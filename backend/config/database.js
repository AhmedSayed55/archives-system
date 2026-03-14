
require("dotenv").config();
const app_env = process.env.APP_ENV;
const sequelize = require('sequelize');
const config = require('./config')[app_env];

const conn = new sequelize(config.database, config.username, config.password, {
    host: config.host,
    port: config.port,
    dialect: config.dialect,
    timezone: '+02:00', // Write operations in UTC+02:00 (Cairo timezone)
    dialectOptions: {
        timezone: '+02:00', // Force read operations in Cairo timezone
        dateStrings: true,
        typeCast: (field, next) => {
            if (field.type === 'DATETIME') {
                return new Date(field.string()).toLocaleString('en-US', {
                    timeZone: 'Africa/Cairo',
                });
            }
            return next();
        },
    },
});




conn
    .authenticate()
    .then(() => {
        console.log("Connection has been established successfully");
    })
    .catch((error) => {
        console.log("Unable to connect to the database: ", error);
});


module.exports = conn;

