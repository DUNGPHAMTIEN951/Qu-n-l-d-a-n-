import React, { useState } from 'react';
import { CheckCircleIcon } from '../components/Icons';

interface ForgotPasswordPageProps {
    onBackToLogin: () => void;
    onResetPassword: (email: string) => Promise<boolean>;
}

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onBackToLogin, onResetPassword }) => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);
        
        // Basic email validation
        if (!email.includes('@')) {
            setError('Vui lòng nhập một địa chỉ email hợp lệ.');
            setLoading(false);
            return;
        }

        const success = await onResetPassword(email);
        if (success) {
            setMessage(`Nếu tài khoản ${email} tồn tại trong hệ thống, một liên kết đặt lại mật khẩu đã được gửi đến.`);
        } else {
            setError('Đã có lỗi xảy ra. Vui lòng thử lại sau.');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-2xl overflow-hidden">
                <div className="px-8 py-10">
                    <div className="text-center mb-8">
                        <img src="https://i.pinimg.com/originals/af/c0/8f/afc08f682827de2bc682d262448ade00.png" alt="HUMG Logo" className="w-20 h-20 mx-auto mb-4" />
                        <h1 className="text-3xl font-bold text-brand-primary">Quên mật khẩu</h1>
                        <p className="text-gray-500 mt-2">Nhập email của bạn để đặt lại mật khẩu.</p>
                    </div>
                    
                    {message ? (
                        <div className="text-center p-4 bg-green-100 text-green-800 rounded-lg">
                            <CheckCircleIcon className="w-12 h-12 mx-auto mb-2 text-green-500" />
                            <h3 className="font-semibold mb-2">Kiểm tra hộp thư của bạn</h3>
                            <p className="text-sm">{message}</p>
                             <button
                                onClick={onBackToLogin}
                                className="mt-6 inline-block align-baseline font-bold text-sm text-brand-secondary hover:text-brand-primary"
                            >
                                Quay lại đăng nhập
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                                    Địa chỉ Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="email@humg.edu.vn"
                                    className="shadow-sm appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent"
                                    required
                                />
                            </div>
                            
                            {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center">{error}</p>}
                            
                            <div className="flex flex-col space-y-4 mt-6">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-brand-primary hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 disabled:bg-gray-400"
                                >
                                    {loading ? 'Đang gửi...' : 'Gửi liên kết đặt lại'}
                                </button>
                                <button
                                    type="button"
                                    onClick={onBackToLogin}
                                    className="inline-block align-baseline font-bold text-sm text-brand-secondary hover:text-brand-primary"
                                >
                                    Quay lại đăng nhập
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
