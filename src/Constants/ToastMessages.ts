import type { IToastMessage } from '@/Common/Components/ToastMessages';

export const BookCreateSuccess: IToastMessage = { Title: 'Success', Message: 'Book was created successfully!' };
export const BookUpdateSuccess: IToastMessage = { Title: 'Success', Message: 'Book was updated successfully!' };
export const BookSaveError: IToastMessage = { Title: 'Failed to save book!', Message: '' };
export const BookDeleteSuccess: IToastMessage = { Title: 'Success', Message: 'Book was deleted successfully!' };
export const BooksDeleteSuccess: IToastMessage = { Title: 'Success', Message: 'Books were deleted successfully!' };
export const BookDeleteError: IToastMessage = { Title: 'Failed to delete book!', Message: '' };

export const ChapterUpdateSuccess: IToastMessage = { Title: 'Success', Message: 'Chapter was updated successfully!' };
export const ChapterUpdateError: IToastMessage = { Title: 'Failed to update chapter!', Message: '' };

export const UserUpdateSuccess: IToastMessage = { Title: 'Success', Message: 'User was updated successfully!' };
export const UserUpdateError: IToastMessage = { Title: 'Failed to update user!', Message: '' };

export const ProfilePictureUploadSuccess: IToastMessage = { Title: 'Success', Message: 'Profile picture was uploaded successfully!' };
export const ProfilePictureUploadError: IToastMessage = { Title: 'Failed to upload profile picture!', Message: '' };
export const ProfilePictureRemoveSuccess: IToastMessage = { Title: 'Success', Message: 'Profile picture was removed successfully!' };
export const ProfilePictureRemoveError: IToastMessage = { Title: 'Failed to remove profile picture!', Message: '' };
