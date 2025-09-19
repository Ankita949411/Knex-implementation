import knex from "knex";
const config = require("../../knexfile.js");

if (!config.localhost) {
  throw new Error("Database configuration not found for localhost environment");
}

const db = knex(config.localhost);
export default db;
