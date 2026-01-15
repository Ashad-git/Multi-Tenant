
const users = [
  { 
    id: 1, 
    name: 'Admin User', 
    email: 'admin@orga.com', 
    password: 'password',
    role: 'admin', 
    tenantId: 'org-a' 
  },
  { 
    id: 2, 
    name: 'Agent User', 
    email: 'agent@orga.com', 
    password: 'password',
    role: 'agent', 
    tenantId: 'org-a' 
  },
  { 
    id: 3, 
    name: 'Admin User B', 
    email: 'admin@orgb.com', 
    password: 'password',
    role: 'admin', 
    tenantId: 'org-b' 
  },
  { 
    id: 4, 
    name: 'Agent User B', 
    email: 'agent@orgb.com', 
    password: 'password',
    role: 'agent', 
    tenantId: 'org-b' 
  }
];

export const authService = {
  login: async (email, password) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    // Store user in localStorage for persistence
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },
  
  logout: () => {
    localStorage.removeItem('currentUser');
  },
  
  getCurrentUser: () => {
    const userJson = localStorage.getItem('currentUser');
    if (userJson) {
      const user = JSON.parse(userJson);
      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  }
};