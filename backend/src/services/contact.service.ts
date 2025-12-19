import { PrismaClient, Prisma } from '@prisma/client';
import { AppError } from '../middleware/errorHandler.js';
import {
  CreateContactInput,
  UpdateContactInput,
  QueryParamsInput,
} from '../validators/contact.validator.js';

const prisma = new PrismaClient();

export interface PaginatedResult<T> {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
}

export class ContactService {
  async findAll(params: QueryParamsInput): Promise<PaginatedResult<any>> {
    const { q, page, pageSize, sort = 'createdAt', order = 'desc' } = params;
    const skip = (page - 1) * pageSize;

    const where: Prisma.ContactWhereInput = q
      ? {
          OR: [
            { name: { contains: q, mode: 'insensitive' } },
            { email: { contains: q, mode: 'insensitive' } },
          ],
        }
      : {};

    const [data, total] = await Promise.all([
      prisma.contact.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { [sort]: order },
      }),
      prisma.contact.count({ where }),
    ]);

    return {
      data,
      page,
      pageSize,
      total,
    };
  }

  async findById(id: string) {
    const contact = await prisma.contact.findUnique({
      where: { id },
    });

    if (!contact) {
      throw new AppError(404, 'Contato não encontrado', 'NotFound');
    }

    return contact;
  }

  async create(data: CreateContactInput) {
    try {
      return await prisma.contact.create({
        data,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new AppError(
          409,
          'Email já cadastrado',
          'Conflict'
        );
      }
      throw error;
    }
  }

  async update(id: string, data: UpdateContactInput) {
    await this.findById(id);

    try {
      return await prisma.contact.update({
        where: { id },
        data,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new AppError(
          409,
          'Email já cadastrado',
          'Conflict'
        );
      }
      throw error;
    }
  }

  async delete(id: string) {
    await this.findById(id);

    await prisma.contact.delete({
      where: { id },
    });
  }
}

export const contactService = new ContactService();

