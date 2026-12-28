export interface ICurrentUserDto {
  userId: string;
  roleName: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  status: string;
  profilePictureUrl?: string;
  permissions: string[];
}

export interface IUpdateCurrentUserRequest {
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  profilePictureUrl?: string;
}
