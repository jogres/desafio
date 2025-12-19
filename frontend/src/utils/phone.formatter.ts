import {
  parsePhoneNumber,
  isValidPhoneNumber,
  AsYouType,
  type CountryCode,
} from 'libphonenumber-js';

export function formatPhoneAsYouType(phone: string): string {
  if (!phone) return '';

  try {
    let digitsOnly = phone.replace(/[^\d+]/g, '');
    
    if (digitsOnly.length === 0) return '';

    if (digitsOnly.startsWith('+')) {
      const formatter = new AsYouType();
      return formatter.input(digitsOnly);
    }

    const withPlus = `+${digitsOnly}`;
    const formatter = new AsYouType();
    return formatter.input(withPlus);
  } catch {
    return phone;
  }
}

export function validatePhone(phone: string): boolean {
  if (!phone) return false;

  try {
    const phoneToValidate = phone.startsWith('+') ? phone : `+${phone.replace(/\D/g, '')}`;
    return isValidPhoneNumber(phoneToValidate);
  } catch {
    return false;
  }
}

export function formatPhoneForDisplay(phone: string): string {
  if (!phone) return '';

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

export function normalizePhone(phone: string): string {
  if (!phone) return '';

  try {
    const phoneNumber = parsePhoneNumber(phone);
    if (phoneNumber.isValid()) {
      return phoneNumber.number;
    }
    return phone;
  } catch {
    return phone;
  }
}

export function getPhoneCountryInfo(phone: string): {
  country?: CountryCode;
  countryCallingCode?: string;
  nationalNumber?: string;
} {
  try {
    const phoneNumber = parsePhoneNumber(phone);
    if (phoneNumber.isValid()) {
      return {
        country: phoneNumber.country as CountryCode,
        countryCallingCode: phoneNumber.countryCallingCode,
        nationalNumber: phoneNumber.nationalNumber,
      };
    }
    return {};
  } catch {
    return {};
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
