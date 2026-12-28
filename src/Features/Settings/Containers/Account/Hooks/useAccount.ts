import { toast } from '@/Common/Components/ToastMessages';
import { UserUpdateError, UserUpdateSuccess } from '@/Constants/ToastMessages';
import { useProfilePicture } from '@/Hooks/useProfilePicture';
import { useGetCurrentUserQuery, useUpdateCurrentUserMutation } from '@/Services/Users';

export interface AccountFormData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export function useAccount() {
  const { data: user, isLoading } = useGetCurrentUserQuery();
  const [updateUser, { isLoading: isSaving }] = useUpdateCurrentUserMutation();
  const { imageUrl: pictureUrl } = useProfilePicture(user?.userId, user?.profilePictureUrl);

  const initialValues: AccountFormData = {
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    phoneNumber: user?.phoneNumber ?? '',
  };

  const handleSave = async (values: AccountFormData) => {
    try {
      await updateUser({
        firstName: values.firstName,
        lastName: values.lastName,
        phoneNumber: values.phoneNumber || undefined,
        profilePictureUrl: user?.profilePictureUrl,
      }).unwrap();
      toast.success(UserUpdateSuccess);
    } catch {
      toast.error(UserUpdateError);
    }
  };

  return { user, isLoading, isSaving, pictureUrl, initialValues, handleSave };
}
