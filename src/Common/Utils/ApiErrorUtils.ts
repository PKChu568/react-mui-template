export interface ValidationErrorResponse {
    status: number;
    title: string;
    detail: string;
    errors?: Record<string, string[]>;
}

export const getApiErrorMessage = (error: unknown): string => {
    if (!error) return 'An unknown error occurred.';

    // Handle RTK Query error shape where the actual response is in 'data'
    const errorData = (error as { data?: unknown }).data || error;
    const typedErrorData = errorData as ValidationErrorResponse; // Cast to expected shape for checks

    // Check for structured validation errors
    if (typedErrorData.errors && typeof typedErrorData.errors === 'object') {
        const messages = Object.values(typedErrorData.errors).flat();
        if (messages.length > 0 && typeof messages[0] === 'string') {
            return messages[0] as string;
        }
    }

    // Fallback to detail
    if (typeof typedErrorData.detail === 'string') {
        return typedErrorData.detail;
    }

    // Fallback to title
    if (typeof typedErrorData.title === 'string') {
        return typedErrorData.title;
    }

    // Fallback to message (generic JS error)
    const errorObj = typedErrorData as unknown as Record<string, unknown>;
    if (typeof errorObj.message === 'string') {
        return errorObj.message;
    }

    return 'An unexpected error occurred.';
};
