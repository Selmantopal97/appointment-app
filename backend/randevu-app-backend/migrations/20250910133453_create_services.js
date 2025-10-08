export async function up(knex) {
    await knex.schema.createTable("services", (table) => {
        table.increments("id").primary()
        table.string("name").notNullable().unique() // ör: Kardiyoloji
        table.text("description")
        table.decimal("price", 10, 2).notNullable()
        table.timestamps(true, true)
    })
}

export async function down(knex) {
    await knex.schema.dropTableIfExists("services")
}
