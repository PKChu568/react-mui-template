import { useState } from 'react';
import { Formik } from 'formik';
import { Avatar, Box, Grid, Stack, Typography } from '@mui/material';
import type { E164Number } from 'libphonenumber-js/core';
import { Button } from '@/Common/Components/Button';
import { EmptyDetail } from '@/Common/Components/EmptyDetail/EmptyDetail';
import { PhoneInput } from '@/Common/Components/PhoneInput';
import { DetailPageSkeleton } from '@/Common/Components/Skeletons/DetailPageSkeleton/DetailPageSkeleton';
import TextField from '@/Common/Components/TextField/TextField';
import { ChangePhotoDialog } from './Components/ChangePhotoDialog';
import { useAccount } from './Hooks/useAccount';
import { accountSchema } from './Validations/accountSchema';

/** The signed-in user's own details, so it needs no permission. */
export default function Account() {
  const { user, isLoading, isSaving, pictureUrl, initialValues, handleSave } = useAccount();
  const [photoDialogOpen, setPhotoDialogOpen] = useState(false);

  if (isLoading) {
    return <DetailPageSkeleton />;
  }

  if (!user) {
    return <EmptyDetail message="Your account could not be loaded." />;
  }

  const initials = `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() || 'U';

  return (
    <Box sx={{ maxWidth: 560 }}>
      <Typography variant="h5" component="h1" fontWeight={700} color="text.heading" sx={{ mb: 3 }}>
        Account
      </Typography>

      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
        <Avatar
          src={pictureUrl}
          alt=""
          sx={{ width: 72, height: 72, fontSize: 26, fontWeight: 600, bgcolor: 'primary.light', color: 'primary.main' }}
        >
          {initials}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle1" fontWeight={600} noWrap>
            {user.firstName} {user.lastName}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user.roleName}
          </Typography>
          <Button size="small" sx={{ px: 0, minWidth: 0 }} onClick={() => setPhotoDialogOpen(true)}>
            Change photo
          </Button>
        </Box>
      </Stack>

      <Formik
        initialValues={initialValues}
        validationSchema={accountSchema}
        onSubmit={handleSave}
        enableReinitialize
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit, setFieldValue }) => (
          <Stack component="form" noValidate onSubmit={handleSubmit} spacing={2}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="First name"
                  name="firstName"
                  size="small"
                  required
                  value={values.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.firstName && Boolean(errors.firstName)}
                  helperText={touched.firstName && errors.firstName}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  label="Last name"
                  name="lastName"
                  size="small"
                  required
                  value={values.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.lastName && Boolean(errors.lastName)}
                  helperText={touched.lastName && errors.lastName}
                />
              </Grid>
            </Grid>
            <TextField label="Email" size="small" value={user.email} disabled />
            <PhoneInput
              label="Phone"
              placeholder="Enter phone number..."
              value={(values.phoneNumber || undefined) as E164Number | undefined}
              onChange={(phone) => void setFieldValue('phoneNumber', phone ?? '')}
              error={Boolean(errors.phoneNumber)}
              helperText={errors.phoneNumber}
            />
            <Box>
              <Button type="submit" variant="contained" color="contrasted" loading={isSaving}>
                Save changes
              </Button>
            </Box>
          </Stack>
        )}
      </Formik>

      <ChangePhotoDialog
        open={photoDialogOpen}
        onClose={() => setPhotoDialogOpen(false)}
        userId={user.userId}
        currentPictureUrl={pictureUrl}
      />
    </Box>
  );
}
