import { useState, useEffect } from 'react';
import { useTenant } from '../contexts/TenantContext';
import { useAuth } from '../contexts/AuthContext';
import { leadsService } from '../services/leadsService';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const LeadsModule = () => {
  const { currentTenant } = useTenant();
  const { user } = useAuth();
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
   const [loading, setLoading] = useState(true);
  const [updatingLeadId, setUpdatingLeadId] = useState(null);

  useEffect(() => {
    const fetchLeads = async () => {
      if (!currentTenant) return;
      
      try {
        const leadsData = await leadsService.getLeads(currentTenant.id);
        setLeads(leadsData);
        setFilteredLeads(leadsData);
      } catch (error) {
        console.error('Error fetching leads:', error);
      } finally {
        setLoading(false);
      }
    };

    setLoading(true);
    fetchLeads();
  }, [currentTenant]);

  useEffect(() => {
    if (statusFilter === 'all') {
      setFilteredLeads(leads);
    } else {
      setFilteredLeads(leads.filter(lead => lead.status === statusFilter));
    }
  }, [leads, statusFilter]);

  const handleStatusChange = async (leadId, newStatus) => {
    if (!currentTenant) return;
    
    setUpdatingLeadId(leadId);
    
    try {
      await leadsService.updateLeadStatus(currentTenant.id, leadId, newStatus);
      
        // Update local state
      setLeads(prevLeads => 
        prevLeads.map(lead => 
          lead.id === leadId ? { ...lead, status: newStatus } : lead
        )
      );
    } catch (error) {
      console.error('Error updating lead status:', error);
    } finally {
      setUpdatingLeadId(null);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'new': return 'status-badge new';
      case 'contacted': return 'status-badge contacted';
      case 'qualified': return 'status-badge qualified';
      case 'converted': return 'status-badge converted';
      default: return 'status-badge';
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="leads-module">
      <div className="module-header">
        <h2>Leads</h2>
        <div className="filter-container">
          <label htmlFor="status-filter">Filter by Status:</label>
          <select 
            id="status-filter" 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter"
          >
            <option value="all">All</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="converted">Converted</option>
          </select>
        </div>
      </div>
      
      {filteredLeads.length === 0 ? (
        <EmptyState message="No leads found" />
      ) : (
        <div className="leads-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Status</th>
                {user?.role === 'admin' && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map(lead => (
                <tr key={lead.id}>
                  <td>{lead.name}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.email}</td>
                  <td>
                    <span className={getStatusBadgeClass(lead.status)}>
                      {lead.status}
                    </span>
                  </td>
                  {user?.role === 'admin' && (
                    <td>
                      <select 
                        value={lead.status} 
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        disabled={updatingLeadId === lead.id}
                        className="status-select"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="converted">Converted</option>
                      </select>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LeadsModule;