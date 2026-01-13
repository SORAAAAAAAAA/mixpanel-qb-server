import { Request, Response } from 'express';
import * as usersService from './users.service';

export const getAll = async (req: Request, res: Response) => {
    try {
        const users = await usersService.getAllUsers();

        // Returns Users
        res.json(users);

    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};

export const getById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const user = await usersService.getUserById(id);

        // Checks if User exists
        if (!user) {
            return res.status(404).json({ error: 'User not Found' })
        }

        // Returns User
        res.json(user);

    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch user' });
    }
};