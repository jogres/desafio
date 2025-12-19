import { Request, Response, NextFunction } from 'express';
import { contactService } from '../services/contact.service.js';
import {
  createContactSchema,
  updateContactSchema,
  queryParamsSchema,
} from '../validators/contact.validator.js';

export class ContactController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const params = queryParamsSchema.parse(req.query);
      const result = await contactService.findAll(params);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const contact = await contactService.findById(id);
      res.json(contact);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = createContactSchema.parse(req.body);
      const contact = await contactService.create(data);
      res.status(201).json(contact);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const data = updateContactSchema.parse(req.body);
      const contact = await contactService.update(id, data);
      res.json(contact);
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await contactService.delete(id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export const contactController = new ContactController();

