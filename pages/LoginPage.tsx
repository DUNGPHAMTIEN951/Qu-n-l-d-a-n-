import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (username: string, pass: string) => Promise<boolean>;
  onShowSso: () => void;
  onShowForgotPassword: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onShowSso, onShowForgotPassword }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const success = await onLogin(username, password);
    if (!success) {
      setError('Tên đăng nhập hoặc mật khẩu không đúng.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="px-8 py-10">
          <div className="text-center mb-8">
             <img src="https://i.pinimg.com/originals/af/c0/8f/afc08f682827de2bc682d262448ade00.png" alt="HUMG Logo" className="w-20 h-20 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-brand-primary">Hệ thống Cấp chứng nhận CĐR</h1>
            <p className="text-gray-500 mt-2">Trường Đại học Mỏ - Địa chất</p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                Tên đăng nhập / Email
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ví dụ: sv001 hoặc staff01"
                className="shadow-sm appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                Mật khẩu
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="•••••••••"
                className="shadow-sm appearance-none border rounded w-full py-3 px-4 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent"
                required
              />
              <button
                type="button"
                onClick={onShowForgotPassword}
                className="inline-block align-baseline font-bold text-sm text-brand-secondary hover:text-brand-primary"
              >
                Quên mật khẩu?
              </button>
            </div>
            {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center">{error}</p>}
            <div className="flex flex-col space-y-4">
              <button
                type="submit"
                disabled={loading}
                className="bg-brand-primary hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 disabled:bg-gray-400"
              >
                {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
              </button>
              <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-gray-300"></div>
                  <span className="flex-shrink mx-4 text-gray-400">hoặc</span>
                  <div className="flex-grow border-t border-gray-300"></div>
              </div>
              <button
                type="button"
                onClick={onShowSso}
                className="bg-white border border-gray-300 hover:bg-gray-100 text-gray-800 font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 flex items-center justify-center"
              >
                <img src="https://i.pinimg.com/originals/af/c0/8f/afc08f682827de2bc682d262448ade00.png" alt="HUMG SSO" className="w-6 h-6 mr-2"/>
                Đăng nhập bằng Email HUMG (SSO)
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;