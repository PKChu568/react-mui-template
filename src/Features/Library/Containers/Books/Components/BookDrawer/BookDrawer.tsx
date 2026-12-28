import React from 'react';
import { Formik, useFormikContext } from 'formik';
import { Stack, Box } from '@mui/material';
import { Drawer } from '@/Common/Components/Drawer';
import TextField from '@/Common/Components/TextField/TextField';
import {
    useCreateBookMutation,
    useUpdateBookMutation,
} from '@/Services/Books/BooksApi';
import { bookSchema } from './Validations/bookSchema';
import { toast } from '@/Common/Components/ToastMessages';
import { BookCreateSuccess, BookSaveError, BookUpdateSuccess } from '@/Constants/ToastMessages';
import type { BookFormData } from '../../Hooks/useBooks';

export interface BookDrawerProps {
    open: boolean;
    onClose: () => void;
    initialData?: BookFormData;
    bookId?: number;
}

const FormContent: React.FC<{
    open: boolean;
    onClose: () => void;
    bookId?: number;
    isSaving: boolean;
}> = ({ open, onClose, bookId, isSaving }) => {
    const {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        resetForm,
        dirty,
    } = useFormikContext<BookFormData>();

    React.useEffect(() => {
        if (!open) resetForm();
    }, [open, resetForm]);

    return (
        <Drawer
            open={open}
            onClose={onClose}
            isDirty={dirty}
            title={bookId ? 'Edit book' : 'Create book'}
            width={400}
            primaryAction={{
                label: bookId ? 'Save changes' : 'Create',
                onClick: () => {
                    handleSubmit();
                },
                loading: isSaving,
            }}
            secondaryAction={{
                label: 'Cancel',
                onClick: onClose,
                disabled: isSaving,
            }}
        >
            <Stack spacing={2}>
                <Box>
                    <TextField
                        label="Name"
                        required
                        fullWidth
                        size="small"
                        name="bookName"
                        value={values.bookName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.bookName && Boolean(errors.bookName)}
                        helperText={touched.bookName && errors.bookName}
                        placeholder="Enter book name"
                    />
                </Box>
                <Box>
                    <TextField
                        label="Description"
                        fullWidth
                        multiline
                        rows={4}
                        size="small"
                        name="bookDescription"
                        value={values.bookDescription}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                            touched.bookDescription &&
                            Boolean(errors.bookDescription)
                        }
                        helperText={
                            touched.bookDescription && errors.bookDescription
                        }
                        placeholder="Enter description (optional)"
                    />
                </Box>
            </Stack>
        </Drawer>
    );
};

export const BookDrawer: React.FC<BookDrawerProps> = ({
    open,
    onClose,
    initialData,
    bookId,
}) => {
    const [createBook, { isLoading: isCreating }] =
        useCreateBookMutation();
    const [updateBook, { isLoading: isUpdating }] =
        useUpdateBookMutation();

    const isSaving = isCreating || isUpdating;

    const handleSave = async (values: BookFormData) => {
        try {
            if (bookId) {
                await updateBook({
                    id: bookId,
                    bookName: values.bookName,
                    bookDescription: values.bookDescription || null,
                }).unwrap();
                toast.success(BookUpdateSuccess);
            } else {
                await createBook({
                    bookName: values.bookName,
                    bookDescription: values.bookDescription || null,
                }).unwrap();
                toast.success(BookCreateSuccess);
            }
            onClose();
        } catch {
            toast.error(BookSaveError);
        }
    };

    return (
        <Formik
            initialValues={{
                bookName: initialData?.bookName ?? '',
                bookDescription: initialData?.bookDescription ?? '',
            }}
            validationSchema={bookSchema}
            onSubmit={(values) => {
                void handleSave(values);
            }}
            enableReinitialize
        >
            <FormContent
                open={open}
                onClose={onClose}
                bookId={bookId}
                isSaving={isSaving}
            />
        </Formik>
    );
};
