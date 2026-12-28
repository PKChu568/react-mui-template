import { userManager } from '../AuthConfig';

/** Returns the signed-in user's token, or null when login is off or the token has expired. */
export async function getAccessToken(): Promise<string | null> {
  const user = await userManager?.getUser();
  return user && !user.expired ? user.access_token : null;
}
