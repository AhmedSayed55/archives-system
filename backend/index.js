const express = require('express');
const db = require('./models');
const app = express();
const apiRoutes = express.Router();
const cors = require( "cors" );
const seedHabara2055typeIfEmpty = require('./seeders/habaratSeeder'); // 👈 Import the seeder


app.use(cors());

seedHabara2055typeIfEmpty();


const authRoutes = require( "./routes/auth.route" );
const User = require( "./routes/user.route" )
const hesabElsanfMorfakGeneralRoutes = require( "./routes/hesabElsanfMorfakGeneral.route" );
const hesabElsanfRoutes = require( "./routes/hesabSanf.route" );
const ElOhdaElKamlaElKiada = require( "./routes/ElOhdaElKamlaElKiada.route" );
const ElOhdaElKamlaElStartegy = require( "./routes/ElOhdaElKamlaElStrategy.route" );
const MokatabatSaderaExternal = require( "./routes/mokatbat-sadera-external.route" );
const MokatabatSaderaInternal = require( "./routes/mokatbat-sadera-internal.route" );
const MokatabatWaredaInternal = require( "./routes/mokatbat-wareda-internal.route" );
const MokatabatWaredaExternal = require( "./routes/mokatbat-wareda-External.route" );
const Habara = require("./routes/habara.route");
const Paper = require("./routes/paper.route");
const Habara2055type = require("./routes/habara2055type.route");
const Habara3015type = require("./routes/habara3015type.route");
const Habara3005type = require("./routes/habara3005type.route");
const Habara5722type = require("./routes/habara5722type.route");
const Habara3320type = require("./routes/habara3320type.route");
const Habara4318type = require("./routes/habara4318type.route");
const HabaraRedtype = require("./routes/habaraRedtype.route");
const HabaraBlacktype = require("./routes/habaraBlacktype.route");
const HabaraYellowtype = require("./routes/habaraYellowtype.route");
const HabaraBluetype = require("./routes/habaraBluetype.route");
const papers1type = require("./routes/papers1.route")


apiRoutes.use( "/auth", authRoutes );
apiRoutes.use( "/hesabElsanfMorfakGeneral", hesabElsanfMorfakGeneralRoutes );
apiRoutes.use( "/hesabElsanf", hesabElsanfRoutes );
apiRoutes.use( "/ElOhdaElKamlaElKiada", ElOhdaElKamlaElKiada );
apiRoutes.use( "/ElOhdaElKamlaElStrategy", ElOhdaElKamlaElStartegy );
apiRoutes.use( "/MokatabatSaderaExternal", MokatabatSaderaExternal );
apiRoutes.use( "/MokatabatSaderaInternal", MokatabatSaderaInternal );
apiRoutes.use( "/MokatabatWaredaInternal", MokatabatWaredaInternal );
apiRoutes.use( "/MokatabatWaredaExternal", MokatabatWaredaExternal );
apiRoutes.use( "/users", User );
apiRoutes.use( "/habara", Habara );
apiRoutes.use( "/paper", Paper );
apiRoutes.use( "/Habara2055type", Habara2055type );
apiRoutes.use( "/Habara3015type", Habara3015type );
apiRoutes.use( "/Habara3005type", Habara3005type );
apiRoutes.use( "/Habara5722type", Habara5722type );
apiRoutes.use( "/Habara4318type", Habara4318type );
apiRoutes.use( "/Habara3320type", Habara3320type );
apiRoutes.use( "/HabaraRedtype", HabaraRedtype );
apiRoutes.use( "/HabaraBluetype", HabaraBluetype );
apiRoutes.use( "/HabaraYellowtype", HabaraYellowtype );
apiRoutes.use( "/HabaraBlacktype", HabaraBlacktype );
apiRoutes.use( "/paperstype", papers1type );


app.use(express.json());

app.use( '/api', apiRoutes );

app.use( express.static( "uploads/hesabElsarfMorfakGeneral" ));
app.use( express.static( "uploads/hesabElsarfMorfak" ));
app.use( express.static( "uploads/ElOhdaElKamlKiada" ));
app.use( express.static( "uploads/ElOhdaElKamlStrategy" ));
app.use( express.static( "uploads/MokatabatSaderaExternal" ));
app.use( express.static( "uploads/MokatabatSaderaInternal" ));
app.use( express.static( "uploads/MokatabatWaredaInternal" ));
app.use( express.static( "uploads/MokatabatWaredaExternal" ));


app.listen(3001, () => console.log('Server running on port 3001'));
