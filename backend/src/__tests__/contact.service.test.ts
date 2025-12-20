import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { PrismaClient } from '@prisma/client';
import { ContactService } from '../services/contact.service.js';

const prisma = new PrismaClient();
const contactService = new ContactService();

describe('ContactService', () => {
  beforeEach(async () => {
    await prisma.contact.deleteMany();
  });

  afterEach(async () => {
    await prisma.contact.deleteMany();
  });

  it('should create a contact', async () => {
    const contactData = {
      name: 'Test User',
      email: 'test@example.com',
      phone: '+55 11 99999-9999',
    };

    const contact = await contactService.create(contactData);

    expect(contact).toMatchObject(contactData);
    expect(contact.id).toBeDefined();
  });

  it('should find all contacts with pagination', async () => {
    await contactService.create({
      name: 'User 1',
      email: 'user1@example.com',
      phone: '+55 11 11111-1111',
    });

    await contactService.create({
      name: 'User 2',
      email: 'user2@example.com',
      phone: '+55 11 22222-2222',
    });

    const result = await contactService.findAll({
      page: 1,
      pageSize: 10,
      order: 'asc',
      sort: 'name',
      q: '',
      dateFrom: '',
      dateTo: '',
    });

    expect(result.data).toHaveLength(2);
    expect(result.total).toBe(2);
    expect(result.page).toBe(1);
  });
});
