import React, { useId } from 'react';
import {
    TextField as MuiTextField,
    Box,
    Typography,
    type TextFieldProps as MuiTextFieldProps
} from '@mui/material';
import { styled } from '@mui/material/styles';

export type TextFieldProps = Omit<MuiTextFieldProps, 'label'> & {
    label?: string;
};

const StyledMuiTextField = styled(MuiTextField)(({ theme }) => ({
    '& .MuiOutlinedInput-input::placeholder': {
        color: theme.palette.text.disabled,
        opacity: 1,
    },
}));

const LabelContainer = styled(Box)(({ theme }) => ({
    marginBottom: theme.spacing(0.5),
    display: 'flex',
    alignItems: 'center',
}));

const LabelText = styled(Typography)(({ theme }) => ({
    fontSize: '0.875rem',
    fontWeight: 500,
    color: theme.palette.text.primary,
}));

const RequiredMark = styled('span')(({ theme }) => ({
    color: theme.palette.error.main,
    marginLeft: theme.spacing(0.5),
}));

const TextField: React.FC<TextFieldProps> = ({
    label,
    required,
    fullWidth = true,
    id,
    ...props
}) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const labelId = `${inputId}-label`;

    // A select has no input to point a <label> at, so it refers to the label by its ID instead
    const slotProps = props.select && label
        ? { ...props.slotProps, select: { labelId, ...props.SelectProps, ...(props.slotProps?.select as object) } }
        : props.slotProps;

    return (
        <Box sx={{ width: fullWidth ? '100%' : 'auto', display: 'flex', flexDirection: 'column' }}>
            {label && (
                <LabelContainer>
                    <LabelText
                        {...{ component: 'label', htmlFor: props.select ? undefined : inputId }}
                        id={labelId}
                        variant="body2"
                        sx={{ fontSize: 12, fontWeight: 500, color: "text.secondary" }}>
                        {label}
                    </LabelText>
                    {required && <RequiredMark>*</RequiredMark>}
                </LabelContainer>
            )}
            <StyledMuiTextField
                fullWidth={fullWidth}
                variant="outlined"
                required={required}
                {...props}
                id={inputId}
                slotProps={slotProps}
                label={null}
                InputLabelProps={{ shrink: false }}
            />
        </Box>
    );
};

export default TextField;