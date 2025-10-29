
import React from 'react';
import { Application, ApplicationStatus, Staff } from '../../types';
import { CheckCircleIcon, ClockIcon, DocumentDuplicateIcon } from '../../components/Icons';

interface StaffDashboardProps {
    staff: Staff;
    applications: Application[];
    setActiveView: (view: string) => void;
}

const StaffDashboard: React.FC<StaffDashboardProps> = ({ staff, applications, setActiveView }) => {
    const totalApps = applications.length;
    const approvedApps = applications.filter(a => a.status === ApplicationStatus.APPROVED).length;
    const pendingApps = applications.filter(a => a.status === ApplicationStatus.PENDING).length;
    const rejectedApps = applications.filter(a => a.status === ApplicationStatus.REJECTED).length;

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-800">Chào mừng, {staff.name}!</h2>
                <p className="text-gray-600">Đây là trang tổng quan hệ thống cấp chứng nhận CĐR.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                    <div className="bg-yellow-100 p-4 rounded-full">
                        <ClockIcon className="w-8 h-8 text-yellow-600" />
                    </div>
                    <div className="ml-4">
                        <p className="text-gray-500">Chờ duyệt</p>
                        <p className="text-3xl font-bold text-gray-800">{pendingApps}</p>
                    </div>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                    <div className="bg-green-100 p-4 rounded-full">
                        <CheckCircleIcon className="w-8 h-8 text-green-600" />
                    </div>
                    <div className="ml-4">
                        <p className="text-gray-500">Đã duyệt</p>
                        <p className="text-3xl font-bold text-gray-800">{approvedApps}</p>
                    </div>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                    <div className="bg-red-100 p-4 rounded-full">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div className="ml-4">
                        <p className="text-gray-500">Bị từ chối</p>
                        <p className="text-3xl font-bold text-gray-800">{rejectedApps}</p>
                    </div>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                    <div className="bg-gray-100 p-4 rounded-full">
                        <DocumentDuplicateIcon className="w-8 h-8 text-gray-600" />
                    </div>
                    <div className="ml-4">
                        <p className="text-gray-500">Tổng hồ sơ</p>
                        <p className="text-3xl font-bold text-gray-800">{totalApps}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Tác vụ nhanh</h3>
                <div className="flex flex-wrap gap-4">
                    <button onClick={() => setActiveView('review')} className="bg-brand-secondary hover:bg-brand-primary text-white font-bold py-3 px-6 rounded-lg transition-colors">
                        Duyệt hồ sơ đang chờ
                    </button>
                    <button onClick={() => setActiveView('schedule')} className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                        Cập nhật lịch cấp chứng nhận
                    </button>
                     <button onClick={() => setActiveView('data')} className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                        Quản lý dữ liệu thi
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StaffDashboard;
   