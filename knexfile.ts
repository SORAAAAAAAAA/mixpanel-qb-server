import type { Knex } from 'knex';
import dotenv from 'dotenv-flow';

// Skip loading .env files if environment variables are already set (e.g., via Docker)
if (!process.env.DATABASE_URL) {
    dotenv.config();
}

const config: { [key: string]: Knex.Config } = {
    development: {
        client: 'pg',
        connection: process.env.DATABASE_URL!,
        migrations: { directory: './migrations', extension: 'ts' },
        seeds: { directory: './seeds', extension: 'ts' },
    },
    production: {
        client: 'pg',
        connection: process.env.DATABASE_URL!,
        pool: { min: 2, max: 10 },
        migrations: { directory: './migrations', extension: 'ts' },
        seeds: { directory: './seeds', extension: 'ts' },
    },
};
export default config;