const DB_NAME = 'UserAvatarCache';
const STORE_NAME = 'avatars';
const DB_VERSION = 1;

export const openDB = (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
            const db = (event.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
            }
        };

        request.onsuccess = (event) => {
            resolve((event.target as IDBOpenDBRequest).result);
        };

        request.onerror = (event) => {
            reject((event.target as IDBOpenDBRequest).error);
        };
    });
};

/**
 * Saves a profile picture blob to IndexedDB, indexed by user ID.
 */
export const saveAvatarToCache = async (userId: string, blob: Blob): Promise<void> => {
    try {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(STORE_NAME, 'readwrite');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.put(blob, userId);

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error('Failed to save avatar to cache:', error);
    }
};

/**
 * Retrieves a profile picture blob from IndexedDB by user ID.
 */
export const getAvatarFromCache = async (userId: string): Promise<Blob | undefined> => {
    try {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(STORE_NAME, 'readonly');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.get(userId);

            request.onsuccess = () => {
                resolve(request.result as Blob | undefined);
            };
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error('Failed to get avatar from cache:', error);
        return undefined;
    }
};

/**
 * Deletes a profile picture from the cache.
 */
export const deleteAvatarFromCache = async (userId: string): Promise<void> => {
    try {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(STORE_NAME, 'readwrite');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.delete(userId);

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error('Failed to delete avatar from cache:', error);
    }
};
