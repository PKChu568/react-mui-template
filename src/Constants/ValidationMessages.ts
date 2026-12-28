export const Fields = {
  Name: 'Name',
  Description: 'Description',
  'First name': 'First name',
  'Last name': 'Last name',
  'Email address': 'Email address',
};

export const ValidationMessages = {
  required: (field: string) => `${field} is required`,
  maxChars: (field: string, max: number) => `${field} must not exceed ${max} characters`,
  fileSizeMax: (sizeLabel: string) => `File size must not exceed ${sizeLabel}`,
  duplicateName: (entity: string) => `A ${entity} with this name already exists`,
  invalidFileType: 'Only PNG, JPG, and WEBP files are allowed',
  invalidFileSelected: 'Invalid file selected',
};

export default ValidationMessages;
