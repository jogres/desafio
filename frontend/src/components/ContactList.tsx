import type { Contact } from '../types/contact';
import { formatPhoneWithFlag } from '../utils/phone.formatter';
import './ContactList.css';

interface ContactListProps {
  contacts: Contact[];
  loading: boolean;
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

export function ContactList({
  contacts,
  loading,
  onEdit,
  onDelete,
}: ContactListProps) {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Carregando contatos...</p>
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <p>Nenhum contato encontrado</p>
      </div>
    );
  }

  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <div key={contact.id} className="contact-card">
          <div className="contact-info">
            <h3>{contact.name}</h3>
            <p className="contact-email">{contact.email}</p>
            <p className="contact-phone">{formatPhoneWithFlag(contact.phone)}</p>
            <p className="contact-date">
              Criado em: {new Date(contact.createdAt).toLocaleDateString('pt-BR')}
            </p>
          </div>
          <div className="contact-actions">
            <button
              onClick={() => onEdit(contact)}
              className="btn-edit"
              aria-label="Editar contato"
            >
              ✏️ Editar
            </button>
            <button
              onClick={() => onDelete(contact.id)}
              className="btn-delete"
              aria-label="Excluir contato"
            >
              🗑️ Excluir
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

