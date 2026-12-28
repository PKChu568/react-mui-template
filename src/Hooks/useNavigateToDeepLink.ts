import { useNavigate } from 'react-router-dom';

export const useNavigateToDeepLink = () => {
    const navigate = useNavigate();

    const navigateToDeepLink = (deepLink: string) => {
        if (!deepLink) return;
        // Navigate to the provided deep link
        // We assume the deepLink is a valid internal path logic (e.g. /services/projects/123)
        // If it comes with a leading slash, it treats as absolute from root.
        navigate(deepLink);
    };

    return { navigateToDeepLink };
};
