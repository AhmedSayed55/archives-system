const jwt = require( "jsonwebtoken" );

const verifyToken = ( req, res, next ) =>
{
    const { authorization } = req.headers;
    const token = authorization && authorization.split( " " )[ 1 ];

    if ( token == null )
    {
        return res.status( 403 ).json( { message: "Invalid Token" } );
    }

    jwt.verify( token, process.env.TOKEN_SECRET, ( err, loggedInUser ) =>
    {
        if ( err )
        {
            return res.status( 403 ).json( { message: `Invalid Token: ${ err }` } );
        }

        req.user = loggedInUser;
        return next(); // Ensure next is called only when token is valid
    } );
};

module.exports = verifyToken;