import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Users, 
  UserCog, 
  BarChart3, 
  Settings,
  // Archive
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ isOpen }) => {
  const { user } = useAuth();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Tasks', href: '/tasks', icon: CheckSquare },
    { name: 'Teams', href: '/teams', icon: Users },
    // { name: 'Reports', href: '/reports', icon: BarChart3 },
  ];

  const adminNavigation = [
    { name: 'User Management', href: '/users', icon: UserCog },
    { name: 'System Settings', href: '/settings', icon: Settings },
    // { name: 'Archive', href: '/archive', icon: Archive },
  ];

  const NavItem = ({ item, isActive }) => (
    <NavLink
      to={item.href}
      className={({ isActive: linkActive }) =>
        `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
          linkActive
            ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        }`
      }
    >
      <item.icon className="h-5 w-5" />
      <span className="font-medium">{item.name}</span>
    </NavLink>
  );

  return (
    <div className={`fixed left-0 top-16 h-full bg-white border-r border-gray-200 transition-all duration-300 z-40 ${
      isOpen ? 'w-64' : 'w-0 overflow-hidden'
    }`}>
      <div className="p-4 h-full overflow-y-auto custom-scrollbar">
        <nav className="space-y-2">
          <div className="pb-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4">
              Main Menu
            </p>
            <div className="mt-2 space-y-1">
              {navigation.map((item) => (
                <NavItem key={item.name} item={item} />
              ))}
            </div>
          </div>

          {user?.role === 'admin' && (
            <div className="border-t border-gray-200 pt-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4">
                Administration
              </p>
              <div className="mt-2 space-y-1">
                {adminNavigation.map((item) => (
                  <NavItem key={item.name} item={item} />
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-gray-200 pt-4">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Need Help?</h3>
              <p className="text-xs text-gray-600 mb-3">
                Check out our documentation or contact support.
              </p>
              <button className="w-full bg-blue-600 text-white text-xs font-medium py-2 px-3 rounded-md hover:bg-blue-700 transition-colors">
                Get Support
              </button>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;