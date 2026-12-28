import React, { useState, useEffect } from "react";
import { Box, Typography, Avatar, Link, useTheme } from "@mui/material";
import { useDropzone } from "react-dropzone";
import { CommonDialog } from "@/Common/Components/Dialogs/CommonDialog";
import { useUpdateCurrentUserProfilePictureMutation, useDeleteCurrentUserProfilePictureMutation } from "@/Services/Users/UsersApi";
import { useGetCurrentUserQuery } from "@/Services/Users";
import { toast } from "@/Common/Components/ToastMessages";
import { ProfilePictureUploadSuccess, ProfilePictureUploadError, ProfilePictureRemoveSuccess, ProfilePictureRemoveError } from "@/Constants/ToastMessages";

import { deleteAvatarFromCache } from "@/Services/Cache/UserAvatarCache";
import { ValidationMessages } from '@/Constants/ValidationMessages';

export interface ChangePhotoDialogProps {
  open: boolean;
  onClose: () => void;
  userInitials: string;
  userId?: string;
  currentProfilePictureUrl?: string;
}

const ChangePhotoDialog: React.FC<ChangePhotoDialogProps> = ({
  open: isOpen,
  onClose,
  userInitials,
  userId,
  currentProfilePictureUrl,
}) => {
  const theme = useTheme();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [localProfilePictureUrl, setLocalProfilePictureUrl] = useState<string | undefined>(currentProfilePictureUrl);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [updateProfilePicture, { isLoading: isUploading }] = useUpdateCurrentUserProfilePictureMutation();
  const [deleteProfilePicture, { isLoading: isDeleting }] = useDeleteCurrentUserProfilePictureMutation();
  const { refetch } = useGetCurrentUserQuery();

  const { getRootProps, getInputProps, isDragActive, open: openFilePicker } = useDropzone({
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/webp': ['.webp']
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    onDrop: (acceptedFiles, rejectedFiles) => {
      setValidationError(null); // Clear previous errors

      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        if (rejection.errors.some(error => error.code === 'file-too-large')) {
          setValidationError(ValidationMessages.fileSizeMax('5MB'));
        } else if (rejection.errors.some(error => error.code === 'file-invalid-type')) {
          setValidationError(ValidationMessages.invalidFileType);
        } else {
          setValidationError(ValidationMessages.invalidFileSelected);
        }
        return;
      }

      if (acceptedFiles.length > 0) {
        setSelectedFile(acceptedFiles[0]);
      }
    }
  });

  // Reset selected file and local profile picture when dialog opens/closes
  useEffect(() => {
    if (isOpen) {
      setLocalProfilePictureUrl(currentProfilePictureUrl);
      setSelectedFile(null);
      setValidationError(null);
    }
  }, [isOpen, currentProfilePictureUrl]);

  return (
    <CommonDialog
      open={isOpen}
      onClose={onClose}
      title="Change Photo"
      primaryAction={{
        label: isUploading || isDeleting ? "Saving..." : "Save",
        disabled: isUploading || isDeleting,
        onClick: async () => {
          try {
            if (selectedFile) {
              // If the local profile picture was removed, delete the current one first
              if (!localProfilePictureUrl) {
                await deleteProfilePicture().unwrap();
              }
              // Clear local cache for this user
              if (userId) await deleteAvatarFromCache(userId);

              // Upload the new file
              const newUrl = await updateProfilePicture(selectedFile).unwrap();
              toast.success(ProfilePictureUploadSuccess);
              // Update local state with new URL for immediate UI update
              setLocalProfilePictureUrl(newUrl);
            } else if (!localProfilePictureUrl) {
              // Clear local cache
              if (userId) await deleteAvatarFromCache(userId);

              // Only remove the profile picture
              await deleteProfilePicture().unwrap();
              toast.success(ProfilePictureRemoveSuccess);
              // Update local state
              setLocalProfilePictureUrl(undefined);
            }
            // Refetch to ensure parent components have updated data
            await refetch();
            // If no changes, just close
            setSelectedFile(null);
            onClose();
          } catch {
            // console.error('Failed to save profile picture changes:', error);
            if (selectedFile) {
              toast.error(ProfilePictureUploadError);
            } else {
              toast.error(ProfilePictureRemoveError);
            }
          }
        },
      }}
      secondaryAction={{
        label: "Cancel",
        onClick: onClose,
      }}
    >
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        gap={2}
        py={2}
      >
        <Box
          {...getRootProps()}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 2,
            width: '100%',
            height: 280,
            border: isDragActive ? `2px dashed ${theme.palette.primary.main}` : `2px dashed ${theme.palette.grey[300]}`,
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'border-color 0.3s',
            '&:hover': {
              borderColor: theme.palette.primary.main,
            },
          }}
        >
          <input {...getInputProps()} />
          <Avatar
            src={selectedFile ? URL.createObjectURL(selectedFile) : localProfilePictureUrl || undefined}
            sx={{
              width: 120,
              height: 120,
              fontSize: 48,
              bgcolor: theme.palette.primary.light,
              color: theme.palette.primary.main,
            }}
          >
            {!selectedFile && !localProfilePictureUrl && userInitials}
          </Avatar>
          <Typography variant="body2" color="text.secondary">
            Drag and Drop a photo
          </Typography>
          {validationError && (
            <Typography variant="body2" color="error" sx={{ mt: 1, fontWeight: 500 }}>
              {validationError}
            </Typography>
          )}
        </Box>
        <Box display="flex" flexDirection="column" alignItems="center" gap={0.5}>
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="body2" color="text.secondary">Or</Typography>
            <Link
              component="button"
              variant="body2"
              underline="hover"
              sx={{ color: 'primary.main', fontWeight: 500 }}
              onClick={(e) => {
                e.stopPropagation();
                setValidationError(null);
                openFilePicker();
              }}
            >
              Add a photo
            </Link>
            <Typography variant="body2" color="text.secondary">•</Typography>
            <Link
              component="button"
              variant="body2"
              underline="hover"
              sx={{ color: 'error.main', fontWeight: 500 }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedFile(null);
                setLocalProfilePictureUrl(undefined);
                setValidationError(null);
              }}
            >
              Remove photo
            </Link>
          </Box>
          <Typography variant="caption" color="text.disabled" sx={{ fontWeight: 500 }}>
            PNG, JPG, or WEBP &nbsp;|&nbsp; Max 5MB
          </Typography>
        </Box>
      </Box>
    </CommonDialog>
  );
};

export default ChangePhotoDialog;