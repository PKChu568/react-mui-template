import React from "react";
import {
  Box,
  Stack,
  Typography,
  Avatar,
  Paper,
  Divider,
  IconButton,
  Chip,
  MenuItem,
} from "@mui/material";
import TextField from "@/Common/Components/TextField/TextField";
import { Drawer } from "@/Common/Components/Drawer";
import { Button } from "@/Common/Components/Button";
import { useSession } from "@/Authentication/SessionContext";
import { FiEdit2 } from "react-icons/fi";
import { useUserSettings } from "./Hooks";
import ChangePhotoDialog from "./ChangePhotoDialog";
import { PhoneInput } from "@/Common/Components/PhoneInput";
import { useProfilePicture } from './Hooks/useProfilePicture';

export interface AccountSettingsDrawerProps {
  open: boolean;
  onClose: () => void;
}

const AccountSettingsDrawer: React.FC<AccountSettingsDrawerProps> = ({
  open,
  onClose,
}) => {
  const { authEnabled, profile: userProfile } = useSession();

  // Use the custom hook for user settings
  const {
    currentUser,
    formData,
    validationErrors,
    isUpdating,
    handleFieldChange,
    handlePhoneChange,
    handleSave,
    resetForm,
  } = useUserSettings();

  // Get user data from auth context (fallback)
  const userName = userProfile?.name || "Guest";
  const userEmail = userProfile?.email || "No email available";

  // Use API data if available, fallback to auth data
  const displayName = currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : userName;
  const displayEmail = currentUser?.email || userEmail;
  const displayInitials = currentUser
    ? `${currentUser.firstName?.[0] || ''}${currentUser.lastName?.[0] || ''}`.toUpperCase() || 'U'
    : userName.split(" ").map((n: string) => n[0]).join("").toUpperCase() || "U";

  // Fetch profile picture with authentication
  const { imageUrl: profilePictureUrl } = useProfilePicture(currentUser?.userId, currentUser?.profilePictureUrl);

  const [isPhotoDialogOpen, setIsPhotoDialogOpen] = React.useState(false);

  // Reset form data when drawer opens
  React.useEffect(() => {
    if (open) {
      resetForm();
    }
  }, [open, resetForm]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="My Account"
      subtitle="Manage your profile and preferences"
      width={{ xs: "100%", sm: "75%" }}
      maxWidth={1200}
      titleFontSize="1.5rem"
      showCloseButton={true}
    >
      <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={3} height={{ xs: 'auto', md: '100%' }}>
        <Box display="flex" flexDirection="column" gap={2} sx={{ width: { xs: '100%', md: 380 }, flexShrink: 0 }}>
          <Paper
            elevation={0}
            sx={{
              width: "100%",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
              p: 2,
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={1}
            >
              <Typography variant="h6" fontWeight={600}>
                Profile
              </Typography>
              <Chip
                icon={
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "success.main",
                      ml: 1,
                    }}
                  />
                }
                label={authEnabled ? "Signed in" : "Login is off"}
                size="small"
                variant="outlined"
                sx={{
                  borderRadius: 8,
                  fontWeight: 500,
                  fontSize: 13,
                }}
              />
            </Box>
            <Divider sx={{ mb: 3 }} />

            <Box display="flex" alignItems="flex-start" gap={2}>
              <Box position="relative">
                <Avatar
                  src={profilePictureUrl}
                  sx={{
                    width: 96,
                    height: 96,
                    fontSize: 36,
                    fontWeight: 600,
                    bgcolor: "primary.light",
                    color: "primary.main",
                  }}
                >
                  {displayInitials}
                </Avatar>
                <IconButton
                  size="small"
                  aria-label="Change photo"
                  onClick={() => setIsPhotoDialogOpen(true)}
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    bgcolor: "background.paper",
                    border: "1px solid",
                    borderColor: "divider",
                    "&:hover": {
                      bgcolor: "grey.100",
                    },
                  }}
                >
                  <FiEdit2 size={14} />
                </IconButton>
              </Box>

              <ChangePhotoDialog
                open={isPhotoDialogOpen}
                onClose={() => setIsPhotoDialogOpen(false)}
                userInitials={displayInitials}
                userId={currentUser?.userId}
                currentProfilePictureUrl={profilePictureUrl}
              />

              <Box flex={1} mt={2}>
                <Typography variant="h6" fontWeight={600} mb={0.5}>
                  {displayName}
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={0.5}>
                  {displayEmail}
                </Typography>
              </Box>
            </Box>
          </Paper>

          <Box flex={1} ml={2}>
            <Typography variant="body1" color="text.secondary">
              User role
            </Typography>
            <Typography variant="h6" fontWeight={600} mb={0.5}>
              {currentUser?.roleName || "—"}
            </Typography>
          </Box>
        </Box>

        <Paper
          elevation={0}
          sx={{
            flex: 1,
            height: { xs: 'auto', md: '100%' },
            p: 0,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Box
            sx={{
              width: "100%",
              bgcolor: 'background.paper',
              borderRadius: 1,
              border: '1px solid',
              borderColor: 'divider',
              padding: 3,
              flex: { xs: 'initial', md: 1 },
              overflowY: { xs: 'visible', md: 'auto' },
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Stack spacing={3}>
              <Box>
                <TextField
                  label="First name"
                  value={formData.firstName}
                  onChange={handleFieldChange("firstName")}
                  size="small"
                  fullWidth
                  required
                  error={!!validationErrors.firstName}
                  helperText={validationErrors.firstName}
                />
              </Box>
              <Box>
                <TextField
                  label="Last name"
                  value={formData.lastName}
                  onChange={handleFieldChange("lastName")}
                  size="small"
                  fullWidth
                  required
                  error={!!validationErrors.lastName}
                  helperText={validationErrors.lastName}
                />
              </Box>
              <Box>
                <TextField
                  label="Email"
                  value={displayEmail}
                  size="small"
                  fullWidth
                  disabled
                />
              </Box>
              <Box>
                <PhoneInput
                  label="Phone"
                  defaultCountry="US"
                  placeholder="Enter phone number..."
                  value={formData.phoneNumber}
                  onChange={handlePhoneChange}
                />
              </Box>
              <Box>
                <TextField
                  label="Language"
                  select
                  value="English"
                  size="small"
                  fullWidth
                  sx={{
                    '& .MuiInputBase-root': {
                      height: '40px', // Match small TextField height
                    },
                  }}
                >
                  <MenuItem value="English">English</MenuItem>
                </TextField>
              </Box>
            </Stack>
            <Box display="flex" justifyContent="flex-end" gap={2} mt={3}>
              <Button
                variant="contained"
                color="contrasted"
                onClick={async () => {
                  const success = await handleSave();
                  if (success) {
                    onClose();
                  }
                }}
                disabled={isUpdating}
                loading={isUpdating}
                sx={{
                  textTransform: 'none',
                  minWidth: 100,
                  boxShadow: 'none'
                }}
              >
                {isUpdating ? "Saving..." : "Save changes"}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Drawer >
  );
};

export default AccountSettingsDrawer;
