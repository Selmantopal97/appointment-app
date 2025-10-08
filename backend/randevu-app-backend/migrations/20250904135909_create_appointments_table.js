export async function up(knex) {
    return knex.schema.createTable("appointments", (table) => {
        table.increments("id").primary();              // otomatik id
        table.integer("customer_id").notNullable();    // müşteri id
        table.string("customer_name").notNullable();   // müşteri adı
        table.string("doctor_name").notNullable();     // doktor adı
        table.string("service").notNullable();         // hizmet tipi
        table.dateTime("appointment_date").notNullable(); // randevu tarihi
        table.text("notes");                           // notlar
        table.timestamps(true, true);                  // created_at, updated_at
    });
}

export async function down(knex) {
    return knex.schema.dropTable("appointments");
}
