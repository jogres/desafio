import { useState, useEffect } from 'react';
import axios from 'axios';
import { ContactList } from './components/ContactList';
import { ContactForm } from './components/ContactForm';
import type { Contact, CreateContactInput, PaginatedResult } from './types/contact';
import './App.css';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [sortField, setSortField] = useState<'name' | 'createdAt'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const pageSize = 10;

  const loadContacts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<PaginatedResult<Contact>>('/contacts', {
        params: {
          q: searchTerm || undefined,
          page,
          pageSize,
          sort: sortField,
          order: sortOrder,
          dateFrom: dateFrom || undefined,
          dateTo: dateTo || undefined,
        },
      });
      setContacts(response.data.data);
      setTotal(response.data.total);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Erro ao carregar contatos';
      setError(errorMessage);
      console.error('Erro ao carregar contatos:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, searchTerm, sortOrder, sortField, dateFrom, dateTo]);

  const handleCreate = async (data: CreateContactInput) => {
    try {
      await api.post<Contact>('/contacts', data);
      await loadContacts();
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao criar contato');
      throw err;
    }
  };

  const handleUpdate = async (id: string, data: Partial<CreateContactInput>) => {
    try {
      await api.put<Contact>(`/contacts/${id}`, data);
      await loadContacts();
      setEditingContact(null);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao atualizar contato');
      throw err;
    }
  };

  const handleFormSubmit = async (
    idOrData: string | CreateContactInput,
    data?: Partial<CreateContactInput>
  ) => {
    if (typeof idOrData === 'string') {
      await handleUpdate(idOrData, data!);
    } else {
      await handleCreate(idOrData);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este contato?')) {
      return;
    }
    try {
      await api.delete(`/contacts/${id}`);
      
      const currentPageItemCount = contacts.length;
      const willPageBeEmpty = currentPageItemCount === 1;
      
      if (willPageBeEmpty && page > 1) {
        setPage((prevPage) => Math.max(1, prevPage - 1));
      } else {
        await loadContacts();
      }
      
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao excluir contato');
    }
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
  };

  const handleCancelEdit = () => {
    setEditingContact(null);
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="app">
      <header className="app-header">
        <h1>📇 Cadastro de Contatos</h1>
      </header>

      <main className="app-main">
        <div className="app-content">
          <div className="contacts-section">
            <div className="search-bar">
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="Buscar por nome ou email..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPage(1);
                  }}
                  className="search-input"
                  style={{ flex: 1 }}
                />
                <button
                  onClick={() => {
                    setSortField('name');
                    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                  }}
                  className={`sort-button ${sortField === 'name' ? 'active' : ''}`}
                  title={sortOrder === 'asc' ? 'Ordenar Z-A' : 'Ordenar A-Z'}
                >
                  {sortField === 'name' ? (sortOrder === 'asc' ? 'A-Z' : 'Z-A') : 'Nome'}
                </button>
                <button
                  onClick={() => {
                    setSortField('createdAt');
                    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                  }}
                  className={`sort-button ${sortField === 'createdAt' ? 'active' : ''}`}
                  title={sortOrder === 'asc' ? 'Mais antigos primeiro' : 'Mais recentes primeiro'}
                >
                  {sortField === 'createdAt' ? (sortOrder === 'asc' ? '↑ Data' : '↓ Data') : 'Data'}
                </button>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: '150px' }}>
                  <label style={{ fontSize: '0.85rem', marginBottom: '0.25rem', color: '#666' }}>
                    Data inicial:
                  </label>
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => {
                      setDateFrom(e.target.value);
                      setPage(1);
                    }}
                    className="date-input"
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: '150px' }}>
                  <label style={{ fontSize: '0.85rem', marginBottom: '0.25rem', color: '#666' }}>
                    Data final:
                  </label>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => {
                      setDateTo(e.target.value);
                      setPage(1);
                    }}
                    className="date-input"
                    min={dateFrom || undefined}
                  />
                </div>
                {(dateFrom || dateTo) && (
                  <button
                    onClick={() => {
                      setDateFrom('');
                      setDateTo('');
                      setPage(1);
                    }}
                    className="clear-date-button"
                    title="Limpar filtro de data"
                  >
                    ✕ Limpar
                  </button>
                )}
              </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <ContactList
              contacts={contacts}
              loading={loading}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Anterior
                </button>
                <span>
                  Página {page} de {totalPages} ({total} contatos)
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Próxima
                </button>
              </div>
            )}
          </div>

          <div className="form-section">
            <ContactForm
              contact={editingContact}
              onSubmit={handleFormSubmit}
              onCancel={editingContact ? handleCancelEdit : undefined}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

