
import React from 'react';
import { Application, Student, ApplicationStatus } from '../../types';
import { CheckCircleIcon, ClockIcon, XCircleIcon } from '../../components/Icons';

interface StudentDashboardProps {
    student: Student;
    applications: Application[];
}

const getStatusInfo = (status: ApplicationStatus) => {
    switch (status) {
        case ApplicationStatus.APPROVED:
            return { color: 'green', icon: <CheckCircleIcon className="w-8 h-8 text-status-approved" /> };
        case ApplicationStatus.REJECTED:
            return { color: 'red', icon: <XCircleIcon className="w-8 h-8 text-status-rejected" /> };
        default:
            return { color: 'yellow', icon: <ClockIcon className="w-8 h-8 text-status-pending" /> };
    }
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ student, applications }) => {
    const totalApps = applications.length;
    const approvedApps = applications.filter(a => a.status === ApplicationStatus.APPROVED).length;
    const pendingApps = applications.filter(a => a.status === ApplicationStatus.PENDING).length;
    const latestApp = applications.sort((a,b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime())[0];

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-800">Chào mừng trở lại, {student.name}!</h2>
                <p className="text-gray-600">Đây là trang tổng quan về hồ sơ xin cấp chứng nhận CĐR của bạn.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                    <div className="bg-blue-100 p-4 rounded-full">
                        <CheckCircleIcon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div className="ml-4">
                        <p className="text-gray-500">Đã duyệt</p>
                        <p className="text-3xl font-bold text-gray-800">{approvedApps}</p>
                    </div>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                    <div className="bg-yellow-100 p-4 rounded-full">
                        <ClockIcon className="w-8 h-8 text-yellow-600" />
                    </div>
                    <div className="ml-4">
                        <p className="text-gray-500">Đang xử lý</p>
                        <p className="text-3xl font-bold text-gray-800">{pendingApps}</p>
                    </div>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                    <div className="bg-gray-100 p-4 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                    </div>
                    <div className="ml-4">
                        <p className="text-gray-500">Tổng hồ sơ</p>
                        <p className="text-3xl font-bold text-gray-800">{totalApps}</p>
                    </div>
                </div>
            </div>

            {latestApp && (
                 <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Thông báo mới nhất</h3>
                    <div className={`border-l-4 border-status-${getStatusInfo(latestApp.status).color} p-4 bg-gray-50 rounded-r-lg flex items-start space-x-4`}>
                        <div>{getStatusInfo(latestApp.status).icon}</div>
                        <div>
                            <p className="font-bold text-gray-700">Hồ sơ #{latestApp.id} - {latestApp.examName}</p>
                            <p className="text-gray-600">Trạng thái hồ sơ của bạn đã được cập nhật: <span className="font-semibold">{latestApp.status}</span></p>
                            {latestApp.status === ApplicationStatus.REJECTED && <p className="text-sm text-red-600">Lý do: {latestApp.rejectionReason}</p>}
                            {latestApp.status === ApplicationStatus.APPROVED && <p className="text-sm text-green-600">Chúc mừng! Bạn đã đủ điều kiện nhận chứng nhận. Vui lòng theo dõi lịch cấp chứng nhận.</p>}
                            <p className="text-sm text-gray-400 mt-1">Ngày nộp: {new Date(latestApp.submissionDate).toLocaleDateString('vi-VN')}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
   