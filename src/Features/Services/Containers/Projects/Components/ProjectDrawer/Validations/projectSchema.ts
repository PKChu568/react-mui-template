import * as Yup from 'yup';
import { ValidationMessages, Fields } from '@/Constants/ValidationMessages';

export const projectSchema = Yup.object({
    projectName: Yup.string()
        .trim()
        .required(ValidationMessages.required(Fields.Name))
        .max(150, ValidationMessages.maxChars(Fields.Name, 150)),
    projectDescription: Yup.string().max(
        1000,
        ValidationMessages.maxChars(Fields.Description, 1000),
    ),
});
