import * as Yup from 'yup';
import { ValidationMessages, Fields } from '@/Constants/ValidationMessages';

const name = (field: string) =>
  Yup.string()
    .required(ValidationMessages.required(field))
    // Spaces alone don't count as a name
    .matches(/\S/, ValidationMessages.required(field))
    .max(50, ValidationMessages.maxChars(field, 50));

export const accountSchema = Yup.object({
  firstName: name(Fields['First name']),
  lastName: name(Fields['Last name']),
  phoneNumber: Yup.string().max(20, ValidationMessages.maxChars('Phone number', 20)),
});
