import { useState, useEffect } from 'react';
import { ContactList } from './components/ContactList';
import { ContactForm } from './components/ContactForm';
import { contactService } from './services/contact.service';
import type { Contact, CreateContactInput } from './types/contact';
import './App.css';

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

  const loadContacts = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await contactService.findAll({
        q: searchTerm || undefined,
        page,
        pageSize,
      });
      setContacts(result.data);
      setTotal(result.total);
    } catch (err) {
      setError('Erro ao carregar contatos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, searchTerm]);

  const handleCreate = async (data: CreateContactInput) => {
    try {
      await contactService.create(data);
      await loadContacts();
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao criar contato');
      throw err;
    }
  };

  const handleUpdate = async (id: string, data: Partial<CreateContactInput>) => {
    try {
      await contactService.update(id, data);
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
      await contactService.delete(id);
      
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
              <input
                type="text"
                placeholder="Buscar por nome ou email..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
                className="search-input"
              />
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

