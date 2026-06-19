import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { LoadingOverlay } from './LoadingOverlay';

interface NavigationContextType {
  delayedNavigate: (path: string) => void;
  triggerLoading: (callback: () => void) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [pendingAction, setPendingAction] = useState<{ type: 'nav' | 'callback'; payload: string | (() => void) } | null>(null);
  const navigate = useNavigate();

  const delayedNavigate = (path: string) => {
    setIsLoading(true);
    setPendingAction({ type: 'nav', payload: path });
  };

  const triggerLoading = (callback: () => void) => {
    setIsLoading(true);
    setPendingAction({ type: 'callback', payload: callback });
  };

  const handleLoadingFinished = () => {
    setIsLoading(false);
    if (pendingAction) {
      if (pendingAction.type === 'nav') {
        navigate(pendingAction.payload as string);
      } else {
        (pendingAction.payload as () => void)();
      }
      setPendingAction(null);
    }
  };

  return (
    <NavigationContext.Provider value={{ delayedNavigate, triggerLoading }}>
      {children}
      <LoadingOverlay isVisible={isLoading} onFinished={handleLoadingFinished} />
    </NavigationContext.Provider>
  );
}

export const useDelayedNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useDelayedNavigation must be used within NavigationProvider');
  return context;
};
