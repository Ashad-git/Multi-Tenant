import { useState, useEffect } from 'react';
import { useTenant } from '../contexts/TenantContext';
import { callLogsService } from '../services/callLogsService';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const CallLogsModule = () => {
  const { currentTenant } = useTenant();
  const [callLogs, setCallLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCallLogs = async () => {
      if (!currentTenant) return;
      
      try {
        const logs = await callLogsService.getCallLogs(currentTenant.id);
        setCallLogs(logs);
      } catch (error) {
        console.error('Error fetching call logs:', error);
      } finally {
        setLoading(false);
      }
    };

    setLoading(true);
    fetchCallLogs();
  }, [currentTenant]);

  const getOutcomeBadgeClass = (outcome) => {
    switch (outcome) {
      case 'interested': return 'outcome-badge interested';
      case 'not interested': return 'outcome-badge not-interested';
      case 'follow up': return 'outcome-badge follow-up';
      case 'converted': return 'outcome-badge converted';
      default: return 'outcome-badge';
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="call-logs-module">
      <div className="module-header">
        <h2>Call Logs</h2>
      </div>
      
      {callLogs.length === 0 ? (
        <EmptyState message="No call logs found" />
      ) : (
        <div className="call-logs-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Lead Name</th>
                <th>Date & Time</th>
                <th>Duration (min)</th>
                <th>Outcome</th>
              </tr>
            </thead>
            <tbody>
              {callLogs.map(log => (
                <tr key={log.id}>
                  <td>{log.leadName}</td>
                  <td>{new Date(log.dateTime).toLocaleString()}</td>
                  <td>{log.duration}</td>
                  <td>
                    <span className={getOutcomeBadgeClass(log.outcome)}>
                      {log.outcome}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CallLogsModule;