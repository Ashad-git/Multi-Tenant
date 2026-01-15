
const Settings = () => {
  return (
    <div className="settings">
      <h2 className="settings-title">Settings</h2>
      <div className="settings-content">
        <div className="setting-section">
          <h3>Organization Settings</h3>
          <p>This section is only visible to Admin users.</p>
          <div className="setting-item">
            <label>Organization Name</label>
            <input type="text" defaultValue="Organization A" />
          </div>
          <div className="setting-item">
            <label>Email Notifications</label>
            <input type="checkbox" defaultChecked />
          </div>
          <div className="setting-item">
            <label>Time Zone</label>
            <select>
              <option>UTC-5 (Eastern Time)</option>
              <option>UTC-6 (Central Time)</option>
              <option>UTC-7 (Mountain Time)</option>
              <option>UTC-8 (Pacific Time)</option>
            </select>
          </div>
          <button className="save-btn">Save Settings</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;