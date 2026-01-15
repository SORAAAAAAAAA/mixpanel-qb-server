import knex, { Knex } from 'knex';

const config: Knex.Config = {
    client: 'pg',
    connection: process.env.DATABASE_URL!,
};

if (process.env.NODE_ENV === 'production') {
    config.pool = { min: 2, max: 10 };
}

export default knex(config);