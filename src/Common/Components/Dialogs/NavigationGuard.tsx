import React from 'react';
import { useBlocker } from 'react-router-dom';
import UnsavedChangesDialog from './UnsavedChangesDialog';

interface NavigationGuardProps {
    onDiscard: () => void;
}

/**
 * Asks before leaving the page with unsaved changes.
 *
 * Render it only while there are unsaved changes. React Router supports one
 * blocker at a time, so an idle one would switch off another form's guard.
 */
export const NavigationGuard: React.FC<NavigationGuardProps> = ({ onDiscard }) => {
    const blocker = useBlocker(
        ({ currentLocation, nextLocation }) => currentLocation.pathname !== nextLocation.pathname
    );

    return (
        <UnsavedChangesDialog
            open={blocker.state === 'blocked'}
            onClose={() => blocker.reset?.()}
            onDiscard={() => {
                blocker.proceed?.();
                onDiscard();
            }}
        />
    );
};
