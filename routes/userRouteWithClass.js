import express from 'express';

import UserController from '../utils/crudActivities.js';

const router = express.Router();

const userController = new UserController;

router.get('/users', userController.getUsers);

router.get('/users/:id', userController.getUserById);

router.post('/users', userController.newUser);

router.put('/users/:id', userController.updateUser);

//router.patch('/:id', editUser)

router.delete('/users/:id', userController.deleteUser);

export default router;

