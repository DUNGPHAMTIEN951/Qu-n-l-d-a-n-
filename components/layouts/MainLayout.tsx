
import React from 'react';
import { User, Role } from '../../types';
import { HomeIcon, DocumentAddIcon, UserIcon, LogoutIcon, DocumentDuplicateIcon, CalendarIcon, UsersIcon, DocumentTextIcon } from '../Icons';

interface MainLayoutProps {
  user: User | null;
  onLogout: () => void;
  activeView: string;
  setActiveView: (view: string) => void;
  children: React.ReactNode;
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-brand-accent text-white'
        : 'text-gray-300 hover:bg-brand-secondary hover:text-white'
    }`}
  >
    {icon}
    <span className="ml-4">{label}</span>
  </button>
);

const MainLayout: React.FC<MainLayoutProps> = ({ user, onLogout, activeView, setActiveView, children }) => {
  const isStudent = user?.role === Role.STUDENT;

  const studentNav = [
    { id: 'dashboard', label: 'Trang chủ', icon: <HomeIcon className="w-5 h-5" /> },
    { id: 'applications', label: 'Quản lý hồ sơ', icon: <DocumentAddIcon className="w-5 h-5" /> },
    { id: 'profile', label: 'Thông tin cá nhân', icon: <UserIcon className="w-5 h-5" /> },
  ];

  const staffNav = [
    { id: 'dashboard', label: 'Trang chủ', icon: <HomeIcon className="w-5 h-5" /> },
    { id: 'review', label: 'Duyệt hồ sơ', icon: <DocumentDuplicateIcon className="w-5 h-5" /> },
    { id: 'schedule', label: 'Quản lý lịch cấp', icon: <CalendarIcon className="w-5 h-5" /> },
    { id: 'data', label: 'Quản lý dữ liệu', icon: <UsersIcon className="w-5 h-5" /> },
    { id: 'reports', label: 'Xuất báo cáo', icon: <DocumentTextIcon className="w-5 h-5" /> },
  ];

  const navItems = isStudent ? studentNav : staffNav;

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-primary text-white flex flex-col p-4">
        <div className="text-2xl font-bold mb-8 px-2">
          CĐR HUMG
        </div>
        <nav className="flex-1 space-y-2">
          {navItems.map(item => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={activeView === item.id}
              onClick={() => setActiveView(item.id)}
            />
          ))}
        </nav>
        <div className="mt-auto">
           <NavItem
              icon={<LogoutIcon className="w-5 h-5" />}
              label="Đăng xuất"
              isActive={false}
              onClick={onLogout}
            />
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-800">
                {navItems.find(item => item.id === activeView)?.label || 'Trang chủ'}
            </h1>
            <div className="flex items-center">
                <div className="text-right mr-4">
                    <p className="font-semibold text-gray-700">{user?.name}</p>
                    <p className="text-sm text-gray-500">{user?.email}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-brand-secondary flex items-center justify-center text-white font-bold text-xl">
                    {user?.name.charAt(0)}
                </div>
            </div>
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
   