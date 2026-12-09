require("dotenv").config({ quiet: true });

const required = ["MYSQL_URI", "JWT_SECRET"];
for (const name of required) {
  if (!process.env[name]) {
    throw new Error(`Brak zmiennej ${name} w pliku .env`);
  }
}

module.exports = {
  port: Number(process.env.PORT) || 3000,
  mongoUri: process.env.MONGODB_URI,
  mysqlUri: process.env.MYSQL_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "15m"
};
