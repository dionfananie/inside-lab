import { Menu } from '@base-ui/react/menu';
import { ChevronDown, LogIn, LogOut, Settings, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { logout, useAuth } from '~/lib/auth';

type AuthControlProps = {
  showUserName?: boolean;
  variant?: 'inline' | 'menu';
};

export default function AuthControl({ showUserName = true, variant = 'inline' }: AuthControlProps) {
  const { loading, user } = useAuth();
  const navigate = useNavigate();
  if (loading) return <span className="auth-control-placeholder" aria-hidden="true" />;

  if (!user) {
    return (
      <Link className="auth-control" to="/login">
        <LogIn size={15} />
        Masuk
      </Link>
    );
  }

  if (variant === 'menu') {
    return (
      <Menu.Root>
        <Menu.Trigger className="auth-control auth-control-button" aria-label="Menu akun">
          <Settings size={15} />
          Settings
          <ChevronDown size={14} />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="end" sideOffset={8} className="auth-menu-positioner">
            <Menu.Popup className="auth-menu">
              <Menu.Item className="auth-menu-item" onClick={() => void navigate('/settings')}>
                <Settings size={15} />
                Settings
              </Menu.Item>
              <Menu.Item className="auth-menu-item" onClick={() => void logout()}>
                <LogOut size={15} />
                Logout
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    );
  }

  return (
    <div className="auth-control-group">
      {showUserName && (
        <span className="auth-user" title={user.email}>
          <UserRound size={15} />
          {user.name || user.email}
        </span>
      )}
      <Link className="auth-control" to="/settings">
        <Settings size={15} />
        Pengaturan
      </Link>
      <button className="auth-control auth-control-button" type="button" onClick={() => void logout()}>
        <LogOut size={15} />
        Keluar
      </button>
    </div>
  );
}
