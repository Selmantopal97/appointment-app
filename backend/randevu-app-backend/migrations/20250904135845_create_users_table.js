export function up(knex) {
    return knex.schema.createTable("users", (table) => {
        table.increments("id").primary()
        table.string("firstName").notNullable()
        table.string("lastName").notNullable()
        table.string("email").notNullable().unique()
        table.string("password").notNullable()
        table.enum("role", ["user", "admin"]).defaultTo("user")
        table.timestamps(true, true) // created_at ve updated_at
    })
}

export function down(knex) {
    return knex.schema.dropTableIfExists("users")
}
