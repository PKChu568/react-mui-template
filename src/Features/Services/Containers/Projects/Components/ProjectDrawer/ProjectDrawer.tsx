import React from 'react';
import { Formik, useFormikContext } from 'formik';
import { Stack, Box } from '@mui/material';
import { Drawer } from '@/Common/Components/Drawer';
import TextField from '@/Common/Components/TextField/TextField';
import {
    useCreateProjectMutation,
    useUpdateProjectMutation,
} from '@/Services/Projects/ProjectsApi';
import { projectSchema } from './Validations/projectSchema';
import { toast } from '@/Common/Components/ToastMessages';
import { ProjectCreateSuccess, ProjectSaveError, ProjectUpdateSuccess } from '@/Constants/ToastMessages';
import type { ProjectFormData } from '../../Hooks/useProjects';

export interface ProjectDrawerProps {
    open: boolean;
    onClose: () => void;
    initialData?: ProjectFormData;
    projectId?: number;
}

const FormContent: React.FC<{
    open: boolean;
    onClose: () => void;
    projectId?: number;
    isSaving: boolean;
}> = ({ open, onClose, projectId, isSaving }) => {
    const {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        resetForm,
        dirty,
    } = useFormikContext<ProjectFormData>();

    React.useEffect(() => {
        if (!open) resetForm();
    }, [open, resetForm]);

    return (
        <Drawer
            open={open}
            onClose={onClose}
            isDirty={dirty}
            title={projectId ? 'Edit project' : 'Create project'}
            width={400}
            primaryAction={{
                label: projectId ? 'Save changes' : 'Create',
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
                        name="projectName"
                        value={values.projectName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.projectName && Boolean(errors.projectName)}
                        helperText={touched.projectName && errors.projectName}
                        placeholder="Enter project name"
                    />
                </Box>
                <Box>
                    <TextField
                        label="Description"
                        fullWidth
                        multiline
                        rows={4}
                        size="small"
                        name="projectDescription"
                        value={values.projectDescription}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={
                            touched.projectDescription &&
                            Boolean(errors.projectDescription)
                        }
                        helperText={
                            touched.projectDescription && errors.projectDescription
                        }
                        placeholder="Enter description (optional)"
                    />
                </Box>
            </Stack>
        </Drawer>
    );
};

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({
    open,
    onClose,
    initialData,
    projectId,
}) => {
    const [createProject, { isLoading: isCreating }] =
        useCreateProjectMutation();
    const [updateProject, { isLoading: isUpdating }] =
        useUpdateProjectMutation();

    const isSaving = isCreating || isUpdating;

    const handleSave = async (values: ProjectFormData) => {
        try {
            if (projectId) {
                await updateProject({
                    id: projectId,
                    projectName: values.projectName,
                    projectDescription: values.projectDescription || null,
                }).unwrap();
                toast.success(ProjectUpdateSuccess);
            } else {
                await createProject({
                    projectName: values.projectName,
                    projectDescription: values.projectDescription || null,
                }).unwrap();
                toast.success(ProjectCreateSuccess);
            }
            onClose();
        } catch {
            toast.error(ProjectSaveError);
        }
    };

    return (
        <Formik
            initialValues={{
                projectName: initialData?.projectName ?? '',
                projectDescription: initialData?.projectDescription ?? '',
            }}
            validationSchema={projectSchema}
            onSubmit={(values) => {
                void handleSave(values);
            }}
            enableReinitialize
        >
            <FormContent
                open={open}
                onClose={onClose}
                projectId={projectId}
                isSaving={isSaving}
            />
        </Formik>
    );
};
