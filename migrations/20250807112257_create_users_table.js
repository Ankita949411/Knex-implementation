exports.up = async function (knex) {
  return knex.schema.createTable("users", (table) => {
    table.increments("id");
    table.string("name");
    table.string("email").unique();
  });
};

exports.down = async function (knex) {
  return knex.schema.dropTable("users");
};
