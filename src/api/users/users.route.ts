import { Router } from 'express';
import * as usersController from './users.controller';

const router = Router();

// GET All users
router.get('/', usersController.getAll);

// GET User by ID
router.get('/:id', usersController.getById);

export default router;