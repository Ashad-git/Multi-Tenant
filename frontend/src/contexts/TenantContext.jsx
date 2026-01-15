
import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const TenantContext = createContext();

export function TenantProvider({ children }) {
  const { user } = useAuth();
  const [currentTenant, setCurrentTenant] = useState(null);
  const [availableTenants] = useState([
    { id: 'org-a', name: 'Organization A' },
    { id: 'org-b', name: 'Organization B' }
  ]);

  useEffect(() => {
    if (user) {
      // Set initial tenant based on user's organization
      const userTenant = availableTenants.find(t => t.id === user.tenantId);
      setCurrentTenant(userTenant);
    }
  }, [user, availableTenants]);

  const switchTenant = (tenantId) => {
    const newTenant = availableTenants.find(t => t.id === tenantId);
    if (newTenant) {
      setCurrentTenant(newTenant);
    }
  };

  const value = {
    currentTenant,
    availableTenants,
    switchTenant
  };

  return (
    <TenantContext.Provider value={value}>
      {children}
    </TenantContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTenant() {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
}