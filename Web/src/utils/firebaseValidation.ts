import { JobLevel, LanguageId } from '../types';

export const FIREBASE_FIELD_LIMITS = {
  UID_PATTERN: /^[a-zA-Z0-9_\-]+$/,
  DISPLAY_NAME_MIN: 2,
  DISPLAY_NAME_MAX: 80,
  ROLE_MIN: 2,
  ROLE_MAX: 80,
  EMAIL_MIN: 3,
  EMAIL_MAX: 160,
  PHONE_MIN: 7,
  PHONE_MAX: 24,
  PHONE_PATTERN: /^[0-9+()\-\s]{7,24}$/,
  TIMEZONE_MIN: 2,
  TIMEZONE_MAX: 60,
} as const;

export const ALLOWED_LANGUAGES: LanguageId[] = [
  'typescript',
  'python',
  'rust',
  'go',
  'sql',
  'cpp',
];

export const ALLOWED_JOB_LEVELS: JobLevel[] = [
  'Junior',
  'Mid-Level',
  'Senior',
  'Staff',
];

export interface SignupFormValues {
  displayName: string;
  role: string;
  email: string;
  phone: string;
  timezone: string;
  primaryLanguage: LanguageId;
  targetJobLevel: JobLevel;
}

export function sanitizeAndValidateSignup(values: SignupFormValues): {
  valid: boolean;
  error?: string;
  sanitized: SignupFormValues;
} {
  const displayName = values.displayName.trim().slice(0, FIREBASE_FIELD_LIMITS.DISPLAY_NAME_MAX);
  const role = values.role.trim().slice(0, FIREBASE_FIELD_LIMITS.ROLE_MAX);
  const email = values.email.trim().slice(0, FIREBASE_FIELD_LIMITS.EMAIL_MAX);
  const phone = values.phone.trim().slice(0, FIREBASE_FIELD_LIMITS.PHONE_MAX);
  const timezone = values.timezone.trim().slice(0, FIREBASE_FIELD_LIMITS.TIMEZONE_MAX);

  if (displayName.length < FIREBASE_FIELD_LIMITS.DISPLAY_NAME_MIN) {
    return {
      valid: false,
      error: `Full name must be at least ${FIREBASE_FIELD_LIMITS.DISPLAY_NAME_MIN} characters.`,
      sanitized: { ...values, displayName, role, email, phone, timezone },
    };
  }
  if (role.length < FIREBASE_FIELD_LIMITS.ROLE_MIN) {
    return {
      valid: false,
      error: `Current/target role must be at least ${FIREBASE_FIELD_LIMITS.ROLE_MIN} characters.`,
      sanitized: { ...values, displayName, role, email, phone, timezone },
    };
  }
  if (email.length < FIREBASE_FIELD_LIMITS.EMAIL_MIN || !email.includes('@')) {
    return {
      valid: false,
      error: 'A valid email address is required.',
      sanitized: { ...values, displayName, role, email, phone, timezone },
    };
  }
  if (!FIREBASE_FIELD_LIMITS.PHONE_PATTERN.test(phone)) {
    return {
      valid: false,
      error: 'Phone number must be 7–24 characters using digits, spaces, +, -, or ().',
      sanitized: { ...values, displayName, role, email, phone, timezone },
    };
  }
  if (timezone.length < FIREBASE_FIELD_LIMITS.TIMEZONE_MIN) {
    return {
      valid: false,
      error: 'Please enter a valid timezone (e.g., UTC+5:30 or America/Los_Angeles).',
      sanitized: { ...values, displayName, role, email, phone, timezone },
    };
  }

  return {
    valid: true,
    sanitized: {
      ...values,
      displayName,
      role,
      email,
      phone,
      timezone,
    },
  };
}
