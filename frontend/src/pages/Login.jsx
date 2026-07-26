import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser({ email, password }));
    if (!result.error) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-md border-border bg-card">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold tracking-tight uppercase text-foreground">
            System Access
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter your credentials to access the inventory network.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="p-3 mb-4 text-sm font-medium text-destructive-foreground bg-destructive/90 rounded-md border border-destructive">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Operator Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@system.local"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background border-input focus-visible:ring-ring"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Passcode</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-background border-input focus-visible:ring-ring"
                required
              />
            </div>
            <Button 
              type="submit" 
              className="w-full font-bold tracking-wide uppercase" 
              disabled={isLoading}
            >
              {isLoading ? 'Authenticating...' : 'Initialize Session'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;