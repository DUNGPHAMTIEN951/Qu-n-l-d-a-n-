
import React, { useState, useEffect, useCallback } from 'react';
import { User, Role, Student, Application, ApplicationStatus, Staff, CertificationSchedule } from './types';
import { api } from './services/mockApi';
import LoginPage from './pages/LoginPage';
import MainLayout from './components/layouts/MainLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentApplications from './pages/student/StudentApplications';
import StaffDashboard from './pages/staff/StaffDashboard';
import StaffReview from './pages/staff/StaffReview';
import StaffSchedule from './pages/staff/StaffSchedule';

// Mock student profile page
const StudentProfile: React.FC<{ student: Student }> = ({ student }) => (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold text-gray-800 border-b pb-4 mb-4">Thông tin cá nhân</h3>
        <div className="space-y-4">
            <div><label className="font-bold">Họ tên:</label> {student.name}</div>
            <div><label className="font-bold">MSSV:</label> {student.studentId}</div>
            <div><label className="font-bold">Lớp:</label> {student.class}</div>
            <div><label className="font-bold">Email:</label> {student.email}</div>
            <div><label className="font-bold">Số điện thoại:</label> {student.phone}</div>
            <button className="mt-4 bg-brand-secondary text-white font-bold py-2 px-4 rounded-lg">Chỉnh sửa</button>
        </div>
    </div>
);

// Mock staff data management and report pages
const StaffDataManagement: React.FC = () => <div className="bg-white p-6 rounded-lg shadow-md">Chức năng Quản lý dữ liệu đang được phát triển.</div>;
const StaffReports: React.FC = () => <div className="bg-white p-6 rounded-lg shadow-md">Chức năng Xuất báo cáo đang được phát triển.</div>;


const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [activeView, setActiveView] = useState('dashboard');
    const [loading, setLoading] = useState(false);

    // Student state
    const [studentApplications, setStudentApplications] = useState<Application[]>([]);
    
    // Staff state
    const [allApplications, setAllApplications] = useState<Application[]>([]);

    const fetchStudentData = useCallback(async () => {
        if (currentUser && currentUser.role === Role.STUDENT) {
            setLoading(true);
            const apps = await api.getStudentApplications((currentUser as Student).studentId);
            setStudentApplications(apps);
            setLoading(false);
        }
    }, [currentUser]);

    const fetchStaffData = useCallback(async () => {
         if (currentUser && currentUser.role === Role.STAFF) {
            setLoading(true);
            const apps = await api.getAllApplications();
            setAllApplications(apps);
            setLoading(false);
        }
    }, [currentUser]);

    useEffect(() => {
        if (currentUser?.role === Role.STUDENT) {
            fetchStudentData();
        } else if (currentUser?.role === Role.STAFF) {
            fetchStaffData();
        }
    }, [currentUser, fetchStudentData, fetchStaffData]);

    const handleLogin = async (username: string, pass: string): Promise<boolean> => {
        const user = await api.login(username, pass);
        if (user) {
            setCurrentUser(user);
            setActiveView('dashboard');
            return true;
        }
        return false;
    };

    const handleLogout = () => {
        setCurrentUser(null);
    };

    const handleApplicationSubmit = async (examName: string) => {
        if (currentUser?.role === Role.STUDENT) {
            await api.submitApplication(currentUser as Student, examName);
            await fetchStudentData();
        }
    };
    
    const handleApprove = async (appId: string) => {
        await api.approveApplication(appId);
        await fetchStaffData();
    };

    const handleReject = async (appId: string, reason: string) => {
        await api.rejectApplication(appId, reason);
        await fetchStaffData();
    };


    const renderContent = () => {
        if (loading) {
            return <div className="text-center p-10">Đang tải dữ liệu...</div>;
        }

        if (currentUser?.role === Role.STUDENT) {
            const student = currentUser as Student;
            switch (activeView) {
                case 'dashboard':
                    return <StudentDashboard student={student} applications={studentApplications} />;
                case 'applications':
                    return <StudentApplications student={student} applications={studentApplications} onSubmit={handleApplicationSubmit} />;
                case 'profile':
                    return <StudentProfile student={student} />;
                default:
                    return <StudentDashboard student={student} applications={studentApplications} />;
            }
        }

        if (currentUser?.role === Role.STAFF) {
            const staff = currentUser as Staff;
             switch (activeView) {
                case 'dashboard':
                    return <StaffDashboard staff={staff} applications={allApplications} setActiveView={setActiveView}/>;
                case 'review':
                    return <StaffReview applications={allApplications} onApprove={handleApprove} onReject={handleReject}/>;
                case 'schedule':
                    return <StaffSchedule />;
                case 'data':
                    return <StaffDataManagement />;
                case 'reports':
                    return <StaffReports />;
                default:
                    return <StaffDashboard staff={staff} applications={allApplications} setActiveView={setActiveView}/>;
            }
        }
        return null;
    };

    if (!currentUser) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <MainLayout user={currentUser} onLogout={handleLogout} activeView={activeView} setActiveView={setActiveView}>
            {renderContent()}
        </MainLayout>
    );
};

export default App;
   