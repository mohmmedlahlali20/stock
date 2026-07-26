import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 z-10">
      <div className="flex items-center">
        {/* Breadcrumbs or dynamic titles can be injected here later */}
      </div>

      <div className="flex items-center gap-4">
        <div className="text-sm font-medium text-muted-foreground border-r border-border pr-4">
          OPERATOR: <span className="text-foreground">{user?.name || 'UNKNOWN'}</span>
        </div>
        <Button 
          variant="destructive" 
          size="sm" 
          onClick={handleLogout}
          className="gap-2 font-bold uppercase tracking-wider"
        >
          <LogOut size={16} />
          Disconnect
        </Button>
      </div>
    </header>
  );
};

export default Navbar;