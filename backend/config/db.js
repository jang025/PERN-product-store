const { neon } = require("@neondatabase/serverless");
const dotenv = require("dotenv");
dotenv.config();

const { PGHOST, PGDATABASE, PGUSER, PGPASSWORD } = process.env;

// create SQL connection
// the sql function allows us to write SQL queries safely
const sql = neon(
  `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require&channel_binding=require`
);

module.exports = sql;
