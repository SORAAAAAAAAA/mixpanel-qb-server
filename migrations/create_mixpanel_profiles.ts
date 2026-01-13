import type { Knex } from 'knex';
export async function up(knex: Knex): Promise<void> {
    return knex.schema.createTable('mixpanel_profiles', (table) => {
        table.uuid('distinct_id').primary();
        table.string('name', 255).notNullable();
        table.string('email', 255).notNullable();
        table.text('avatar');
        table.timestamp('created_at');
        table.string('city', 255);
        table.string('region', 255);
        table.string('country_code', 10);
        table.string('os', 50);
        table.jsonb('custom_attributes');
        table.timestamps(true, true);
    });
}
export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTable('mixpanel_profiles');
}