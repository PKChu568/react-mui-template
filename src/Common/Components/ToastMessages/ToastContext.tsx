import { createContext, useContext } from 'react';

type ToastSeverity = 'success' | 'error' | 'info' | 'warning';

export interface ToastContextType {
    successNotify: (message: string, caption?: string) => void;
    errorNotify: (message: string, caption?: string) => void;
    infoNotify: (message: string, caption?: string) => void;
    warningNotify: (message: string, caption?: string) => void;
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (context === undefined) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

export type { ToastSeverity };
