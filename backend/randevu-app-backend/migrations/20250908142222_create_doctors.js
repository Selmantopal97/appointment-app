// migrations/20250908140000_create_doctors.js
export function up(knex) {
    return knex.schema.createTable("doctors", (table) => {
        table.increments("id").primary()
        table.string("name").notNullable()
        table.string("specialty").notNullable()
    })
}

export function down(knex) {
    return knex.schema.dropTableIfExists("doctors")
}