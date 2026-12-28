import { useEffect, useState } from 'react';
import { Stack, Typography } from '@mui/material';
import { Button } from '@/Common/Components/Button';
import { CommonDialog } from '@/Common/Components/Dialogs/CommonDialog';
import { FileUploadBox } from '@/Common/Components/FileUploadBox';
import { toast } from '@/Common/Components/ToastMessages';
import {
  ProfilePictureRemoveError,
  ProfilePictureRemoveSuccess,
  ProfilePictureUploadError,
  ProfilePictureUploadSuccess,
} from '@/Constants/ToastMessages';
import { ValidationMessages } from '@/Constants/ValidationMessages';
import { deleteAvatarFromCache } from '@/Services/Cache/UserAvatarCache';
import {
  useDeleteCurrentUserProfilePictureMutation,
  useUpdateCurrentUserProfilePictureMutation,
} from '@/Services/Users/UsersApi';

const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const MAX_BYTES = 5 * 1024 * 1024;

export interface ChangePhotoDialogProps {
  open: boolean;
  onClose: () => void;
  userId: string;
  currentPictureUrl?: string;
}

export function ChangePhotoDialog({ open, onClose, userId, currentPictureUrl }: ChangePhotoDialogProps) {
  const [file, setFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [removed, setRemoved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadPicture, { isLoading: isUploading }] = useUpdateCurrentUserProfilePictureMutation();
  const [deletePicture, { isLoading: isDeleting }] = useDeleteCurrentUserProfilePictureMutation();

  useEffect(() => {
    if (!file) {
      setFileUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setFileUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const previewUrl = fileUrl ?? (removed ? null : currentPictureUrl ?? null);

  const handleClose = () => {
    setFile(null);
    setRemoved(false);
    setError(null);
    onClose();
  };

  const handleFileSelect = (selected: File) => {
    if (!ACCEPTED_TYPES.includes(selected.type)) {
      setError(ValidationMessages.invalidFileType);
    } else if (selected.size > MAX_BYTES) {
      setError(ValidationMessages.fileSizeMax('5MB'));
    } else {
      setError(null);
      setFile(selected);
    }
  };

  const handleRemove = () => {
    setFile(null);
    setRemoved(true);
    setError(null);
  };

  const handleSave = async () => {
    if (!file && !removed) {
      handleClose();
      return;
    }

    try {
      // Otherwise the cached copy of the old picture would keep showing
      await deleteAvatarFromCache(userId);
      if (file) {
        await uploadPicture(file).unwrap();
        toast.success(ProfilePictureUploadSuccess);
      } else {
        await deletePicture().unwrap();
        toast.success(ProfilePictureRemoveSuccess);
      }
      handleClose();
    } catch {
      toast.error(file ? ProfilePictureUploadError : ProfilePictureRemoveError);
    }
  };

  return (
    <CommonDialog
      open={open}
      onClose={handleClose}
      title="Change photo"
      maxWidth="xs"
      primaryAction={{ label: 'Save', onClick: () => void handleSave(), loading: isUploading || isDeleting }}
      secondaryAction={{ label: 'Cancel', onClick: handleClose }}
    >
      <Stack spacing={1} alignItems="flex-start">
        <Stack sx={{ width: '100%' }}>
          <FileUploadBox
            label="Photo"
            hint="PNG, JPG or WEBP, up to 5MB"
            previewUrl={previewUrl}
            onFileSelect={handleFileSelect}
          />
        </Stack>
        {error && (
          <Typography variant="body2" color="error" role="alert">
            {error}
          </Typography>
        )}
        {previewUrl && (
          <Button size="small" color="error" sx={{ px: 0 }} onClick={handleRemove}>
            Remove photo
          </Button>
        )}
      </Stack>
    </CommonDialog>
  );
}
