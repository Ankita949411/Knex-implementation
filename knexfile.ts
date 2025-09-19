import type { Knex } from "knex";

const config: { [key: string]: Knex.Config } = {
  development: {
    client: "mysql2",
    connection: {
      host: "localhost",
      port: 6033,
      user: "root",
      password: "admin",
      database: "knex_demo",
    },
    migrations: {
      directory: "./migrations",
    },
  },
  localhost: {
    client: "mysql2",
    connection: {
      host: "localhost",
      port: 6033,
      user: "root",
      password: "admin",
      database: "knex_demo",
    },
    migrations: {
      directory: "./migrations",
    },
  },
};

export default config;
