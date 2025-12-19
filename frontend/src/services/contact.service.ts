import axios from 'axios';
import type { Contact, CreateContactInput, PaginatedResult } from '../types/contact';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const contactService = {
  async findAll(params: {
    q?: string;
    page?: number;
    pageSize?: number;
  }): Promise<PaginatedResult<Contact>> {
    const response = await api.get<PaginatedResult<Contact>>('/contacts', {
      params,
    });
    return response.data;
  },

  async findById(id: string): Promise<Contact> {
    const response = await api.get<Contact>(`/contacts/${id}`);
    return response.data;
  },

  async create(data: CreateContactInput): Promise<Contact> {
    const response = await api.post<Contact>('/contacts', data);
    return response.data;
  },

  async update(
    id: string,
    data: Partial<CreateContactInput>
  ): Promise<Contact> {
    const response = await api.put<Contact>(`/contacts/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/contacts/${id}`);
  },
};

