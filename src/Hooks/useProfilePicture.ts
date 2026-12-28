import { useState, useEffect } from 'react';
import { useGetCurrentUserProfilePictureQuery } from '@/Services/Users';
import { getAvatarFromCache, saveAvatarToCache } from '@/Services/Cache/UserAvatarCache';

/**
 * Custom hook to fetch and cache profile picture using IndexedDB.
 * It prioritizes local cache to eliminate redundant API calls across tabs/sessions.
 * 
 * @param userId Unique identifier for the user (used as cache key)
 * @param profilePictureUrl The storage URL/path (used to determine if a fetch is needed)
 */
export const useProfilePicture = (userId?: string, profilePictureUrl?: string) => {
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [isFromCache, setIsFromCache] = useState(false);
  const [isCheckingCache, setIsCheckingCache] = useState(true);
  const [error, setError] = useState<string | undefined>(undefined);

  // 1. Check IndexedDB cache immediately on mount or when userId changes
  useEffect(() => {
    const checkCache = async () => {
      if (!userId) {
        setIsCheckingCache(false);
        return;
      }

      try {
        const cachedBlob = await getAvatarFromCache(userId);
        if (cachedBlob) {
          // console.log('Profile picture loaded from IndexedDB cache');
          const objectUrl = URL.createObjectURL(cachedBlob);
          setImageUrl(objectUrl);
          setIsFromCache(true);
        }
      } catch (err) {
        console.error('Cache check failed:', err);
      } finally {
        setIsCheckingCache(false);
      }
    };

    checkCache();
  }, [userId]);

  // 2. Fetch from API only if:
  // - There is a profilePictureUrl to fetch
  // - It's NOT already found in the shared IndexedDB cache
  // - We've finished checking the cache
  const { data: apiBlob, isLoading: isApiLoading, error: apiError } = useGetCurrentUserProfilePictureQuery(undefined, {
    skip: !profilePictureUrl || isFromCache || isCheckingCache,
  });

  // 3. Update cache when API returns a fresh image
  useEffect(() => {
    if (apiBlob && userId) {
      const objectUrl = URL.createObjectURL(apiBlob);
      setImageUrl(objectUrl);
      saveAvatarToCache(userId, apiBlob);
    }
  }, [apiBlob, userId]);

  // 4. Handle errors and empty states
  useEffect(() => {
    if (apiError && !isFromCache) {
      setError('Failed to load profile picture');
    } else if (!profilePictureUrl && !isCheckingCache) {
      // If the backend says there's no picture URL, and we're not checking cache anymore,
      // we must clear both the image and the 'fromCache' flag.
      setImageUrl(undefined);
      setIsFromCache(false);
    }
  }, [apiError, profilePictureUrl, isFromCache, isCheckingCache]);

  // 5. Cleanup function to revoke object URLs and prevent memory leaks
  useEffect(() => {
    const currentUrl = imageUrl;
    return () => {
      if (currentUrl && currentUrl.startsWith('blob:')) {
        URL.revokeObjectURL(currentUrl);
      }
    };
  }, [imageUrl]);

  return {
    imageUrl,
    isLoading: isCheckingCache || (isApiLoading && !isFromCache),
    error: error || (apiError && !isFromCache ? 'Failed to load profile picture' : undefined),
    isFromCache
  };
};
