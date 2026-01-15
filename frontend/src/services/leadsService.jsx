
const leadsData = {
  'org-a': [
    { id: 1, name: 'John Doe', phone: '555-1234', status: 'new', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', phone: '555-5678', status: 'contacted', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', phone: '555-9012', status: 'qualified', email: 'bob@example.com' },
    { id: 4, name: 'Alice Brown', phone: '555-3456', status: 'new', email: 'alice@example.com' },
    { id: 5, name: 'Charlie Wilson', phone: '555-7890', status: 'converted', email: 'charlie@example.com' }
  ],
  'org-b': [
    { id: 6, name: 'David Lee', phone: '555-1111', status: 'new', email: 'david@example.com' },
    { id: 7, name: 'Emma Davis', phone: '555-2222', status: 'contacted', email: 'emma@example.com' },
    { id: 8, name: 'Frank Miller', phone: '555-3333', status: 'qualified', email: 'frank@example.com' },
    { id: 9, name: 'Grace Taylor', phone: '555-4444', status: 'new', email: 'grace@example.com' },
    { id: 10, name: 'Henry Clark', phone: '555-5555', status: 'converted', email: 'henry@example.com' }
  ]
};

export const leadsService = {
  getLeads: async (tenantId, statusFilter = null) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    let leads = leadsData[tenantId] || [];
    
    if (statusFilter && statusFilter !== 'all') {
      leads = leads.filter(lead => lead.status === statusFilter);
    }
    
    return leads;
  },
  
  updateLeadStatus: async (tenantId, leadId, newStatus) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const leads = leadsData[tenantId] || [];
    const lead = leads.find(l => l.id === leadId);
    
    if (lead) {
      lead.status = newStatus;
      return { success: true };
    }
    
    return { success: false, error: 'Lead not found' };
  }
};