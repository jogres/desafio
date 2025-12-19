import { useState, useEffect } from 'react';
import { z } from 'zod';
import type { Contact, CreateContactInput } from '../types/contact';
import { formatPhoneAsYouType, validatePhone, normalizePhone } from '../utils/phone.formatter';
import './ContactForm.css';

const contactSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').max(100, 'Nome muito longo'),
  email: z.string().email('Email inválido'),
  phone: z
    .string()
    .min(1, 'Telefone é obrigatório')
    .refine((phone) => validatePhone(phone), {
      message: 'Número de telefone inválido. Digite o número completo com código do país.',
    }),
});

interface ContactFormProps {
  contact: Contact | null;
  onSubmit: (
    idOrData: string | CreateContactInput,
    data?: Partial<CreateContactInput>
  ) => Promise<void>;
  onCancel?: () => void;
}

export function ContactForm({ contact, onSubmit, onCancel }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (contact) {
      setFormData({
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
      });
    }
    setErrors({});
  }, [contact]);

  const validate = (): boolean => {
    try {
      contactSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    let processedValue = value;
    
    if (field === 'phone') {
      const cleanValue = value.replace(/[^\d+]/g, '');
      if (cleanValue.length > 0) {
        processedValue = formatPhoneAsYouType(cleanValue);
      } else {
        processedValue = '';
      }
    }
    
    setFormData((prev) => ({ ...prev, [field]: processedValue }));
    
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      let phoneToNormalize = formData.phone;
      if (!phoneToNormalize.startsWith('+')) {
        const cleanPhone = phoneToNormalize.replace(/\D/g, '');
        if (cleanPhone.length > 0) {
          phoneToNormalize = `+${cleanPhone}`;
        }
      } else {
        const digitsOnly = phoneToNormalize.replace(/\D/g, '');
        phoneToNormalize = `+${digitsOnly}`;
      }
      
      const normalizedData = {
        ...formData,
        phone: normalizePhone(phoneToNormalize),
      };

      if (contact) {
        await onSubmit(contact.id, normalizedData);
      } else {
        await onSubmit(normalizedData);
      }
      if (!contact) {
        setFormData({ name: '', email: '', phone: '' });
      }
    } catch (error) {
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <h2>{contact ? '✏️ Editar Contato' : '➕ Novo Contato'}</h2>

      <div className="form-group">
        <label htmlFor="name">Nome *</label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className={errors.name ? 'error' : ''}
          placeholder="Digite o nome"
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          className={errors.email ? 'error' : ''}
          placeholder="exemplo@email.com"
        />
        {errors.email && (
          <span className="error-message">{errors.email}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="phone">Telefone *</label>
        <input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          className={errors.phone ? 'error' : ''}
          placeholder="Digite o número (ex: 5511999999999)"
        />
        {errors.phone && (
          <span className="error-message">{errors.phone}</span>
        )}
        <small className="phone-hint">
          Digite apenas números. O código do país será detectado e formatado automaticamente conforme o padrão do país.
        </small>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn-cancel"
            disabled={isSubmitting}
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          className="btn-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Salvando...' : contact ? 'Atualizar' : 'Criar'}
        </button>
      </div>
    </form>
  );
}

