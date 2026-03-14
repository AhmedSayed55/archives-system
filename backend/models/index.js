const Sequelize = require( "sequelize" );
const db = require( "../config/database" );

//const db = require('../models');
const UserModel = require( "./user" );
const HesabElsanfModel = require("./hesab-ElSanf");
const ElohdaElKamlaKiadaModel = require("./eloHda-elKamla-kiada");
const ElohdaElKamlaStrategyModel = require("./elohda-elkamla-strategy");
const MokatbatWaredaInternalModel = require("./mokatbat-wareda-intrnal");
const MokatbatWaredaExternalModel = require("./mokatbat-wareda-external");
const MokatbatSaderaInternalModel = require("./mokatbat-Sadera-intrnal");
const MokatbatSaderaExternalModel = require("./mokatbat-Sadera-external");
const hesabElSanfMorfakGeneralModel = require("./hesab-ElSanf-morfak-general");
const habaraModel = require("./habara");
const paperModel = require("./papers");
const Habara2055Model = require("./habara2055type");
const Habara3015Model = require("./habara3015type");
const Habara3005Model = require("./habara3005type");
const Habara3320Model = require("./habara3320type");
const Habara5722Model = require("./habara5722type");
const Habara4318Model = require("./habara4318type");
const HabaraRedModel = require("./habaraRedtype");
const HabaraYellowModel = require("./habaraYellowtype");
const HabaraBlueModel = require("./habaraBluetype");
const HabaraBlackModel = require("./habaraBlacktype");
const Paper1Model = require("./papers1");


const User = UserModel( db, Sequelize );
const HesabElSanf = HesabElsanfModel(db , Sequelize);
const ElohdaElKamlaKiada = ElohdaElKamlaKiadaModel(db,Sequelize);
const ElohdaElKamlaStrategy = ElohdaElKamlaStrategyModel(db,Sequelize);
const MokatabatWardaInternal = MokatbatWaredaInternalModel(db,Sequelize);
const MokatabatWardaExternal = MokatbatWaredaExternalModel(db,Sequelize);
const MokatabatSaderaInternal = MokatbatSaderaInternalModel(db,Sequelize);
const MokatabatSaderaExternal = MokatbatSaderaExternalModel(db,Sequelize);
const hesabElSanfMorfakGeneral = hesabElSanfMorfakGeneralModel(db,Sequelize);
const Habara = habaraModel(db,Sequelize);
const Paper = paperModel(db,Sequelize);
const Habara2055type = Habara2055Model(db,Sequelize);
const Habara3015type = Habara3015Model(db,Sequelize);
const Habara3005type = Habara3005Model(db,Sequelize);
const Habara3320type = Habara3320Model(db,Sequelize);
const Habara5722type = Habara5722Model(db,Sequelize);
const Habara4318type = Habara4318Model(db,Sequelize);
const HabaraRedtype = HabaraRedModel(db,Sequelize);
const HabaraYellowtype = HabaraYellowModel(db,Sequelize);
const HabaraBluetype = HabaraBlueModel(db,Sequelize);
const HabaraBlacktype = HabaraBlackModel(db,Sequelize);
const paper1 = Paper1Model(db,Sequelize);


db.sync( { force: false } ).then( () =>
    {
      console.log( "Tables Created Successfully." );
    } );

module.exports = {
    User,
    HesabElSanf,
    ElohdaElKamlaKiada,
    ElohdaElKamlaStrategy,
    MokatabatWardaInternal,
    MokatabatWardaExternal,
    MokatabatSaderaInternal,
    hesabElSanfMorfakGeneral,
    MokatabatSaderaExternal,
    Habara,
    Paper,
    Habara2055type,
    Habara3015type,
    Habara3005type,
    Habara3320type,
    Habara5722type,
    Habara4318type,
    HabaraRedtype,
    HabaraYellowtype,
    HabaraBluetype,
    HabaraBlacktype,
    paper1
};