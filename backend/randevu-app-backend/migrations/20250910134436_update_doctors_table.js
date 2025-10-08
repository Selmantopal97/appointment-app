export async function up(knex) {
    await knex.schema.alterTable("doctors", (table) => {
        // Sütun zaten varsa tekrar ekleme
        table
            .foreign("service_id")
            .references("id")
            .inTable("services")
            .onDelete("CASCADE")
    })
}

export async function down(knex) {
    await knex.schema.alterTable("doctors", (table) => {
        table.dropForeign("service_id")
    })
}


