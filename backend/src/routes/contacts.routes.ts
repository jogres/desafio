import { Router } from 'express';
import { contactController } from '../controllers/contact.controller.js';

export const contactsRouter = Router();

contactsRouter.get('/', contactController.findAll);
contactsRouter.get('/:id', contactController.findById);
contactsRouter.post('/', contactController.create);
contactsRouter.put('/:id', contactController.update);
contactsRouter.delete('/:id', contactController.delete);

