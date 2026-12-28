import { useState, useEffect, useCallback } from 'react';
import { useGetCurrentUserQuery, useUpdateCurrentUserMutation } from '@/Services/Users';
import { toast } from '@/Common/Components/ToastMessages';
import { UserUpdateError, UserUpdateSuccess } from '@/Constants/ToastMessages';
import { validateUserForm, hasValidationErrors } from './validation';
import type { ValidationErrors } from './validation';
import type { E164Number } from 'libphonenumber-js/core';

export interface UserFormData {
  firstName: string;
  lastName: string;
  phoneNumber: E164Number | undefined;
}

export const useUserSettings = () => {
  // Fetch current user data
  const { data: currentUser } = useGetCurrentUserQuery();

  // Form state
  const [formData, setFormData] = useState<UserFormData>({
    firstName: '',
    lastName: '',
    phoneNumber: undefined,
  });

  // Validation state
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  // Update form data when user data loads
  useEffect(() => {
    if (currentUser) {
      setFormData({
        firstName: currentUser.firstName || '',
        lastName: currentUser.lastName || '',
        phoneNumber: currentUser.phoneNumber ? (currentUser.phoneNumber as E164Number) : undefined,
      });
    }
  }, [currentUser]);

  // Mutation hook
  const [updateCurrentUser, { isLoading: isUpdating }] = useUpdateCurrentUserMutation();

  // Handle form field changes
  const handleFieldChange = (field: keyof UserFormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear validation error for this field when user starts typing
    if (validationErrors[field]) {
      setValidationErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  // Handle phone number changes (PhoneInput component)
  const handlePhoneChange = (phoneNumber: E164Number | undefined) => {
    setFormData(prev => ({
      ...prev,
      phoneNumber
    }));

    // Clear validation error for phone number when user starts typing
    if (validationErrors.phoneNumber) {
      setValidationErrors(prev => ({
        ...prev,
        phoneNumber: undefined
      }));
    }
  };

  const validateForm = (): boolean => {
    const errors = validateUserForm(formData);
    setValidationErrors(errors);
    return !hasValidationErrors(errors);
  };

  // Handle save
  const handleSave = async () => {
    if (!validateForm()) {
      return false;
    }

    try {
      await updateCurrentUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phoneNumber?.toString(),
        profilePictureUrl: currentUser?.profilePictureUrl,
      }).unwrap();

      toast.success(UserUpdateSuccess);
      return true; // Success

    } catch (error) {
      console.error('Failed to update profile:', error);
      toast.error(UserUpdateError);
      return false; // Failure
    }
  };

  // Reset form to current user data
  const resetForm = useCallback(() => {
    if (currentUser) {
      setFormData({
        firstName: currentUser.firstName || '',
        lastName: currentUser.lastName || '',
        phoneNumber: currentUser.phoneNumber ? (currentUser.phoneNumber as E164Number) : undefined,
      });
      setValidationErrors({});
    }
  }, [currentUser]);

  return {
    currentUser: currentUser,
    formData,
    validationErrors,
    isUpdating,
    handleFieldChange,
    handlePhoneChange,
    handleSave,
    validateForm,
    resetForm,
  };
};