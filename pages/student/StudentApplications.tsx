
import React, { useState } from 'react';
import { Application, ApplicationStatus, Student } from '../../types';
import { CheckCircleIcon, ClockIcon, XCircleIcon } from '../../components/Icons';

interface StudentApplicationsProps {
    student: Student;
    applications: Application[];
    onSubmit: (examName: string) => Promise<void>;
}

const getStatusChip = (status: ApplicationStatus) => {
    switch (status) {
        case ApplicationStatus.APPROVED:
            return <span className="px-3 py-1 text-xs font-semibold text-green-800 bg-green-200 rounded-full flex items-center gap-1"><CheckCircleIcon className="w-4 h-4"/>{status}</span>;
        case ApplicationStatus.REJECTED:
            return <span className="px-3 py-1 text-xs font-semibold text-red-800 bg-red-200 rounded-full flex items-center gap-1"><XCircleIcon className="w-4 h-4"/>{status}</span>;
        default:
            return <span className="px-3 py-1 text-xs font-semibold text-yellow-800 bg-yellow-200 rounded-full flex items-center gap-1"><ClockIcon className="w-4 h-4"/>{status}</span>;
    }
};

const StudentApplications: React.FC<StudentApplicationsProps> = ({ student, applications, onSubmit }) => {
    const [selectedExam, setSelectedExam] = useState('CĐR Ngoại ngữ Lần 2 2024');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage('');
        try {
            await onSubmit(selectedExam);
            setSubmitMessage('Nộp hồ sơ thành công!');
        } catch (error) {
            setSubmitMessage('Có lỗi xảy ra, vui lòng thử lại.');
        } finally {
            setIsSubmitting(false);
        }
    };
    
    return (
        <div className="space-y-8">
            {/* Create new application */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-800 border-b pb-4 mb-4">Tạo hồ sơ đăng ký mới</h3>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-700 text-sm font-bold mb-2">Họ và tên</label>
                            <input type="text" value={student.name} readOnly className="shadow-sm bg-gray-100 appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight" />
                        </div>
                        <div>
                            <label className="block text-gray-700 text-sm font-bold mb-2">Mã số sinh viên</label>
                            <input type="text" value={student.studentId} readOnly className="shadow-sm bg-gray-100 appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight" />
                        </div>
                        <div className="md:col-span-2">
                             <label htmlFor="exam" className="block text-gray-700 text-sm font-bold mb-2">Chọn kỳ thi CĐR</label>
                             <select id="exam" value={selectedExam} onChange={e => setSelectedExam(e.target.value)} className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent">
                                <option>CĐR Ngoại ngữ Lần 1 2024</option>
                                <option>CĐR Ngoại ngữ Lần 2 2024</option>
                                <option>CĐR Ngoại ngữ Lần 1 2025</option>
                             </select>
                        </div>
                    </div>
                    <div className="mt-6">
                        <button type="submit" disabled={isSubmitting} className="bg-brand-primary hover:bg-blue-800 text-white font-bold py-2 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 disabled:bg-gray-400">
                            {isSubmitting ? 'Đang nộp...' : 'Nộp hồ sơ'}
                        </button>
                    </div>
                    {submitMessage && <p className="mt-4 text-green-600">{submitMessage}</p>}
                </form>
            </div>

            {/* Track applications */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-800 border-b pb-4 mb-4">Theo dõi hồ sơ đã nộp</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mã hồ sơ</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kỳ thi</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày nộp</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ghi chú</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {applications.length > 0 ? applications.map((app, index) => (
                                <tr key={app.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                    <td className="py-4 px-6 whitespace-nowrap font-medium text-gray-900">{app.id}</td>
                                    <td className="py-4 px-6 whitespace-nowrap">{app.examName}</td>
                                    <td className="py-4 px-6 whitespace-nowrap">{new Date(app.submissionDate).toLocaleDateString('vi-VN')}</td>
                                    <td className="py-4 px-6 whitespace-nowrap">{getStatusChip(app.status)}</td>
                                    <td className="py-4 px-6 whitespace-nowrap text-sm">{app.rejectionReason || '—'}</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="text-center py-10 text-gray-500">Bạn chưa có hồ sơ nào.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentApplications;
   