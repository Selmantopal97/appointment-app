export async function up(knex) {
    return knex.schema.alterTable('users', (table) => {
        table.date('birth_date').nullable() // doğum tarihi ekleniyor
    });
}

export async function down(knex) {
    return knex.schema.alterTable('users', (table) => {
        table.dropColumn('birth_date')
    });
}

