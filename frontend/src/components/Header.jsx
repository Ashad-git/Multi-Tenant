import { useAuth } from '../contexts/AuthContext';
import { useTenant } from '../contexts/TenantContext';

const Header = () => {
  const { user, logout } = useAuth();
  const { currentTenant, availableTenants, switchTenant } = useTenant();

  const handleTenantChange = (e) => {
    switchTenant(e.target.value);
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="app-title">Sales Dashboard</h1>
      </div>
      <div className="header-right">
        <div className="user-text">
          <div className="user-info">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">({user?.role})</span>
            </div>
            <div className="tenant-selector">
              <label htmlFor="tenant-select">Organization:</label>
              <select 
                id="tenant-select" 
                value={currentTenant?.id || ''} 
                onChange={handleTenantChange}
                className="tenant-dropdown"
              >
                {availableTenants.map(tenant => (
                  <option key={tenant.id} value={tenant.id}>
                    {tenant.name}
                  </option>
                ))}
              </select>
            </div>
            
        </div>
        <button onClick={logout} className="logout-btn">Logout</button>
      </div>
    </header>
  );
};

export default Header;