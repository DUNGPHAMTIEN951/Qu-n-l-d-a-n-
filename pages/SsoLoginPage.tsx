import React, { useState } from 'react';

interface SsoLoginPageProps {
  onBack: () => void;
}

const SsoLoginPage: React.FC<SsoLoginPageProps> = ({ onBack }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would trigger the SSO flow.
    // For this demo, we'll just show an alert.
    alert(`SSO login flow started for: ${email}`);
  };

  return (
    <div className="fixed inset-0 bg-white z-[100] flex items-center justify-center p-4"
         style={{
          backgroundImage: 'url("https://aadcdn.msftauthimages.net/447973e2-neer8ewzi6dwbz0kubdgizjchqzquwcnaz-ny64zfu8/logintenantbranding/0/illustration?ts=637547610808524414")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
    >
      <div className="absolute inset-0 bg-white bg-opacity-20"></div>
      
      <div className="relative bg-white shadow-xl w-full max-w-md">
        <div className="p-8 pb-0">
          <button onClick={onBack} className="text-gray-600 hover:text-gray-900 mb-4 p-1 absolute top-3 left-3" aria-label="Back">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
          </button>
          
          <div className="pt-8">
            <img 
              src="https://aadcdn.msftauthimages.net/447973e2-neer8ewzi6dwbz0kubdgizjchqzquwcnaz-ny64zfu8/logintenantbranding/0/bannerlogo?ts=637568166959178484" 
              alt="HUMG Logo" 
              className="max-w-[240px] mb-6" 
            />
          
            <h1 className="text-2xl font-semibold mb-6">Đăng nhập</h1>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập tài khoản e-mail đã được cấp"
                  className="w-full px-0 py-2 text-base leading-6 bg-transparent border-0 border-b-2 border-gray-400 focus:outline-none focus:border-blue-600 focus:ring-0"
                />
              </div>

              <p className="text-sm mb-4">
                <a href="#" className="text-blue-600 hover:underline">Bạn không truy cập được vào tài khoản?</a>
              </p>
              
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-[#0067b8] hover:bg-[#005da6] text-white font-bold py-1 px-8"
                >
                  Tiếp theo
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="px-8 py-4 border-t">
            <button className="flex items-center text-gray-700 w-full text-left p-1">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 8a6 6 0 01-7.743 5.743L10 14l-1 1-1 1H6v2H2v-4l4.257-4.257A6 6 0 1118 8zm-6-4a4 4 0 100 8 4 4 0 000-8z" clipRule="evenodd" />
                </svg>
              Tùy chọn đăng nhập
            </button>
        </div>
        <div className="px-8 py-4 text-sm text-gray-700">
          <p>Chào mừng bạn đăng nhập vào hệ thống e-mail HUMG. Hãy sử dụng e-mail này để trao đổi thông tin liên quan đến công việc của Nhà trường và đúng theo quy định của Pháp luật</p>
        </div>
      </div>
      
      <footer className="absolute bottom-0 right-0 p-3 text-white text-sm flex items-center">
        <span>Điều khoản sử dụng</span>
        <span className="mx-2"></span>
        <span>Quyền riêng tư &amp; cookie</span>
        <span className="mx-2"></span>
        <button className="bg-transparent border-none p-1 text-white">...</button>
      </footer>
    </div>
  );
};

export default SsoLoginPage;
