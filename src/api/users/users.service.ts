import * as usersRepository from './users.repository';

export const getAllUsers = async () => {
    const users = await usersRepository.findAll();
    return users.map(transformUser);
};

export const getUserById = async (id: string) => {
    const user = await usersRepository.findById(id);

    if (!user) {
        return null;
    }
    return transformUser(user);
};

const transformUser = (u: any) => ({
    distinctId: u.distinct_id,
    $name: u.name,
    $email: u.email,
    $avatar: u.avatar,
    $created: u.created_at,
    $city: u.city,
    $region: u.region,
    $country_code: u.country_code,
    $os: u.os,
    customAttributes: u.custom_attributes,
});