import type { UserFormData } from './useUserSettings';
import { ValidationMessages, Fields } from '@/Constants/ValidationMessages';

export interface ValidationErrors {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
}

export const validateUserForm = (formData: UserFormData): ValidationErrors => {
  const errors: ValidationErrors = {};

  // First name validation
  if (!formData.firstName.trim()) {
    errors.firstName = ValidationMessages.required(Fields['First name']);
  } else if (formData.firstName.length > 50) {
    errors.firstName = ValidationMessages.maxChars(Fields['First name'], 50);
  }

  // Last name validation
  if (!formData.lastName.trim()) {
    errors.lastName = ValidationMessages.required(Fields['Last name']);
  } else if (formData.lastName.length > 50) {
    errors.lastName = ValidationMessages.maxChars(Fields['Last name'], 50);
  }

  // Phone number validation (optional but if provided, must be valid)
  if (formData.phoneNumber && formData.phoneNumber.length > 20) {
    errors.phoneNumber = ValidationMessages.maxChars('Phone number', 20);
  }

  return errors;
};

export const hasValidationErrors = (errors: ValidationErrors): boolean => {
  return Object.keys(errors).length > 0;
};