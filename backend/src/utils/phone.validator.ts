import { parsePhoneNumber, isValidPhoneNumber, AsYouType } from 'libphonenumber-js';
import { z } from 'zod';

export function validateAndNormalizePhone(phone: string): string {
  try {
    const phoneNumber = parsePhoneNumber(phone);
    
    if (!phoneNumber.isValid()) {
      throw new Error('Número de telefone inválido');
    }

    return phoneNumber.number;
  } catch (error) {
    throw new Error('Número de telefone inválido ou formato não reconhecido');
  }
}

export function formatPhoneForDisplay(phone: string): string {
  if (!phone) return phone;
  
  try {
    const phoneNumber = parsePhoneNumber(phone);
    if (phoneNumber.isValid()) {
      return phoneNumber.formatInternational();
    }
    return phone;
  } catch {
    return phone;
  }
}

function getCountryFlagEmoji(countryCode: string): string {
  if (!countryCode || countryCode.length !== 2) return '';
  
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  
  return String.fromCodePoint(...codePoints);
}

export function formatPhoneWithFlag(phone: string): string {
  if (!phone) return '';

  try {
    const phoneNumber = parsePhoneNumber(phone);
    if (phoneNumber.isValid()) {
      const countryCode = phoneNumber.country;
      const flag = countryCode ? getCountryFlagEmoji(countryCode) : '';
      const formatted = phoneNumber.formatInternational();
      return flag ? `${flag} ${formatted}` : formatted;
    }
    return phone;
  } catch {
    return phone;
  }
}

export const phoneSchema = z
  .string()
  .min(1, 'Telefone é obrigatório')
  .refine(
    (phone) => {
      try {
        return isValidPhoneNumber(phone);
      } catch {
        return false;
      }
    },
    {
      message: 'Número de telefone inválido. Use o formato: +código do país número',
    }
  )
  .transform((phone) => validateAndNormalizePhone(phone));

