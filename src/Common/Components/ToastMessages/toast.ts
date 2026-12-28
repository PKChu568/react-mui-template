import type { IToastMessage } from './IToastMessage';

type NotifyFunction = (message: string, caption?: string) => void;

interface ToastFunctions {
    success: NotifyFunction;
    error: NotifyFunction;
    info: NotifyFunction;
    warning: NotifyFunction;
}

class ToastManager {
    private fns: ToastFunctions | null = null;

    register(fns: ToastFunctions) {
        this.fns = fns;
    }

    success(message: string | IToastMessage, caption?: string) {
        if (this.fns) {
            if (typeof message === 'object') {
                this.fns.success(message.Title, message.Message);
            } else {
                this.fns.success(message, caption);
            }
        } else {
            console.warn('ToastProvider not initialized. Toast message:', message);
        }
    }

    error(message: string | IToastMessage, caption?: string) {
        if (this.fns) {
            if (typeof message === 'object') {
                this.fns.error(message.Title, message.Message);
            } else {
                this.fns.error(message, caption);
            }
        } else {
            console.warn('ToastProvider not initialized. Toast message:', message);
        }
    }

    info(message: string | IToastMessage, caption?: string) {
        if (this.fns) {
            if (typeof message === 'object') {
                this.fns.info(message.Title, message.Message);
            } else {
                this.fns.info(message, caption);
            }
        } else {
            console.warn('ToastProvider not initialized. Toast message:', message);
        }
    }

    warning(message: string | IToastMessage, caption?: string) {
        if (this.fns) {
            if (typeof message === 'object') {
                this.fns.warning(message.Title, message.Message);
            } else {
                this.fns.warning(message, caption);
            }
        } else {
            console.warn('ToastProvider not initialized. Toast message:', message);
        }
    }
}

export const toast = new ToastManager();
