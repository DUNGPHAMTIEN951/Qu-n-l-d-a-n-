import React, { useState } from 'react';
import LoginPage from './LoginPage';
import SsoLoginPage from './SsoLoginPage';
import ForgotPasswordPage from './ForgotPasswordPage';

interface AuthPageProps {
  onLogin: (username: string, pass: string) => Promise<boolean>;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
    const [view, setView] = useState<'login' | 'sso' | 'forgotPassword'>('login');

    const handleResetPassword = async (email: string) => {
        console.log(`Password reset requested for ${email}`);
        // Mock API call for password reset
        await new Promise(resolve => setTimeout(resolve, 1000));
        return true;
    };

    switch (view) {
        case 'sso':
            return <SsoLoginPage onBack={() => setView('login')} />;
        case 'forgotPassword':
            return <ForgotPasswordPage onBackToLogin={() => setView('login')} onResetPassword={handleResetPassword} />;
        default:
            return (
                <LoginPage
                    onLogin={onLogin}
                    onShowSso={() => setView('sso')}
                    onShowForgotPassword={() => setView('forgotPassword')}
                />
            );
    }
};

export default AuthPage;
