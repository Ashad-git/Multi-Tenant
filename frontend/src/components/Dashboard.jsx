import React, { useState, useEffect } from 'react';
import { useTenant } from '../contexts/TenantContext';
import { leadsService } from '../services/leadsService';
import { callLogsService } from '../services/callLogsService';
import LoadingSpinner from './LoadingSpinner';

const Dashboard = () => {
  const { currentTenant } = useTenant();
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    qualifiedLeads: 0,
    totalCalls: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!currentTenant) return;
      
      try {
        const leads = await leadsService.getLeads(currentTenant.id);
        const callLogs = await callLogsService.getCallLogs(currentTenant.id);
        
        setStats({
          totalLeads: leads.length,
          newLeads: leads.filter(l => l.status === 'new').length,
          qualifiedLeads: leads.filter(l => l.status === 'qualified').length,
          totalCalls: callLogs.length
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    setLoading(true);
    fetchStats();
  }, [currentTenant]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Leads</h3>
          <p className="stat-value">{stats.totalLeads}</p>
        </div>
        <div className="stat-card">
          <h3>New Leads</h3>
          <p className="stat-value">{stats.newLeads}</p>
        </div>
        <div className="stat-card">
          <h3>Qualified Leads</h3>
          <p className="stat-value">{stats.qualifiedLeads}</p>
        </div>
        <div className="stat-card">
          <h3>Total Calls</h3>
          <p className="stat-value">{stats.totalCalls}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;