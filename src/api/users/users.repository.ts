import db from '../../db/connection';

export const findAll = async () => {
    return db('mixpanel_profiles').select('*');
};

export const findById = async (id: string) => {
    return db('mixpanel_profiles').where('distinct_id', id).first();
};