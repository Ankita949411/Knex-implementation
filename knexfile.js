const config = {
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

module.exports = config;
