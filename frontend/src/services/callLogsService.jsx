
const callLogsData = {
  'org-a': [
    { id: 1, leadName: 'John Doe', dateTime: '2023-05-15 10:30:00', duration: 15, outcome: 'interested' },
    { id: 2, leadName: 'Jane Smith', dateTime: '2023-05-15 14:20:00', duration: 8, outcome: 'not interested' },
    { id: 3, leadName: 'Bob Johnson', dateTime: '2023-05-16 09:15:00', duration: 22, outcome: 'follow up' },
    { id: 4, leadName: 'Alice Brown', dateTime: '2023-05-16 11:45:00', duration: 12, outcome: 'interested' },
    { id: 5, leadName: 'Charlie Wilson', dateTime: '2023-05-17 16:30:00', duration: 18, outcome: 'follow up' }
  ],
  'org-b': [
    { id: 6, leadName: 'David Lee', dateTime: '2023-05-15 13:00:00', duration: 10, outcome: 'interested' },
    { id: 7, leadName: 'Emma Davis', dateTime: '2023-05-15 15:45:00', duration: 7, outcome: 'not interested' },
    { id: 8, leadName: 'Frank Miller', dateTime: '2023-05-16 10:30:00', duration: 25, outcome: 'follow up' },
    { id: 9, leadName: 'Grace Taylor', dateTime: '2023-05-16 13:15:00', duration: 14, outcome: 'interested' },
    { id: 10, leadName: 'Henry Clark', dateTime: '2023-05-17 09:00:00', duration: 20, outcome: 'converted' }
  ]
};

export const callLogsService = {
  getCallLogs: async (tenantId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return callLogsData[tenantId] || [];
  }
};