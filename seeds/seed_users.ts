import { Knex } from 'knex';
import { faker } from '@faker-js/faker';

faker.seed(12345);


const createUser = () => ({
    distinct_id: faker.string.uuid(),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    avatar: faker.image.avatar(),
    created_at: new Date('2024-01-04').toISOString(),
    city: faker.location.city(),
    region: faker.location.state(),
    country_code: faker.location.country(),
    os: faker.helpers.arrayElement(['Android', 'iOS', 'Windows', 'MacOS']),
    custom_attributes: {
        age: faker.number.int({ min: 18, max: 80 }),
        credit_score: faker.number.int({ min: 300, max: 850 }),
        net_worth_usd: faker.number.int({ min: 1000, max: 1000000 }),
        connected_accounts: faker.number.int({ min: 0, max: 10 }),
        products: faker.helpers.arrayElements(['crypto', 'brokerage', 'banking', 'loans'], { min: 1, max: 4 }),
        geo_source: faker.location.country(),
    },
});

export async function seed(knex: Knex): Promise<void> {
    await knex('mixpanel_profiles').del();
    await knex('mixpanel_profiles').insert(Array.from({ length: 100 }, createUser));
}