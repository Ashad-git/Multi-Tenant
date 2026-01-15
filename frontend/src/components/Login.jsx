import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    const result = await login(email, password);
    
    if (!result.success) {
      setError(result.error);
    }
    
    setIsSubmitting(false);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login to Sales Dashboard</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" disabled={isSubmitting} className="login-btn">
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="demo-accounts">
          <h3>Demo Accounts:</h3>
          <div>Org A Admin: admin@orga.com / password</div>
          <div>Org A Agent: agent@orga.com / password</div>
          <div>Org B Admin: admin@orgb.com / password</div>
          <div>Org B Agent: agent@orgb.com / password</div>
        </div>
      </div>
    </div>
  );
};

export default Login;