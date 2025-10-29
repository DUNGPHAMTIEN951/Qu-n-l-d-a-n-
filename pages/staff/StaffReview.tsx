
import React, { useState } from 'react';
import { Application, ApplicationStatus } from '../../types';
import Modal from '../../components/Modal';
import { EyeIcon } from '../../components/Icons';
import { CheckCircleIcon, ClockIcon, XCircleIcon } from '../../components/Icons';

interface StaffReviewProps {
    applications: Application[];
    onApprove: (appId: string) => Promise<void>;
    onReject: (appId: string, reason: string) => Promise<void>;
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

const StaffReview: React.FC<StaffReviewProps> = ({ applications, onApprove, onReject }) => {
    const [selectedApp, setSelectedApp] = useState<Application | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectionReason, setRejectionReason] = useState('');
    const [filter, setFilter] = useState<ApplicationStatus | 'All'>('All');
    const [search, setSearch] = useState('');

    const openModal = (app: Application) => {
        setSelectedApp(app);
        setRejectionReason('');
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedApp(null);
    };

    const handleApprove = async () => {
        if (selectedApp) {
            await onApprove(selectedApp.id);
            closeModal();
        }
    };

    const handleReject = async () => {
        if (selectedApp && rejectionReason) {
            await onReject(selectedApp.id, rejectionReason);
            closeModal();
        }
    };

    const filteredApplications = applications
        .filter(app => filter === 'All' || app.status === filter)
        .filter(app => 
            app.studentName.toLowerCase().includes(search.toLowerCase()) || 
            app.studentId.toLowerCase().includes(search.toLowerCase())
        );
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 border-b pb-4 mb-4">Duyệt hồ sơ đăng ký</h3>

            <div className="flex flex-wrap gap-4 items-center mb-4">
                <input 
                    type="text" 
                    placeholder="Tìm theo tên hoặc MSSV..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="shadow-sm appearance-none border rounded w-full md:w-1/3 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent"
                />
                 <select 
                    value={filter}
                    onChange={(e) => setFilter(e.target.value as ApplicationStatus | 'All')}
                    className="shadow-sm appearance-none border rounded w-full md:w-auto py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent"
                 >
                    <option value="All">Tất cả trạng thái</option>
                    <option value={ApplicationStatus.PENDING}>Đang xử lý</option>
                    <option value={ApplicationStatus.APPROVED}>Đã duyệt</option>
                    <option value={ApplicationStatus.REJECTED}>Bị từ chối</option>
                </select>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">MSSV</th>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Họ tên</th>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày nộp</th>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hành động</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700">
                        {filteredApplications.map((app, index) => (
                            <tr key={app.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                <td className="py-4 px-6 whitespace-nowrap">{app.studentId}</td>
                                <td className="py-4 px-6 whitespace-nowrap font-medium text-gray-900">{app.studentName}</td>
                                <td className="py-4 px-6 whitespace-nowrap">{new Date(app.submissionDate).toLocaleDateString('vi-VN')}</td>
                                <td className="py-4 px-6 whitespace-nowrap">{getStatusChip(app.status)}</td>
                                <td className="py-4 px-6 whitespace-nowrap">
                                    <button onClick={() => openModal(app)} className="text-brand-secondary hover:text-brand-primary p-2 rounded-full hover:bg-blue-100 transition-colors">
                                        <EyeIcon className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={`Chi tiết hồ sơ #${selectedApp?.id}`}>
                {selectedApp && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div><span className="font-semibold text-gray-600">Họ tên:</span> {selectedApp.studentName}</div>
                            <div><span className="font-semibold text-gray-600">MSSV:</span> {selectedApp.studentId}</div>
                            <div><span className="font-semibold text-gray-600">Kỳ thi:</span> {selectedApp.examName}</div>
                            <div><span className="font-semibold text-gray-600">Ngày nộp:</span> {new Date(selectedApp.submissionDate).toLocaleDateString('vi-VN')}</div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-700">Kết quả (Hệ thống tự động truy xuất)</h4>
                            <p className="text-2xl font-bold text-brand-primary mt-1">{selectedApp.highestScore || 'N/A'} <span className="text-base font-normal text-gray-600">điểm</span></p>
                        </div>
                        {selectedApp.status === ApplicationStatus.PENDING ? (
                            <div>
                                <div className="mb-4">
                                    <label htmlFor="rejectionReason" className="block text-gray-700 text-sm font-bold mb-2">Lý do từ chối (nếu có)</label>
                                    <textarea
                                        id="rejectionReason"
                                        value={rejectionReason}
                                        onChange={(e) => setRejectionReason(e.target.value)}
                                        placeholder="Ví dụ: Thông tin không hợp lệ, Điểm thi chưa đạt chuẩn..."
                                        className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent"
                                        rows={3}
                                    />
                                </div>
                                <div className="flex justify-end gap-4 mt-6">
                                    <button onClick={handleReject} disabled={!rejectionReason} className="bg-status-rejected text-white font-bold py-2 px-6 rounded-lg disabled:bg-gray-300 transition-colors">Từ chối</button>
                                    <button onClick={handleApprove} className="bg-status-approved text-white font-bold py-2 px-6 rounded-lg transition-colors">Phê duyệt</button>
                                </div>
                            </div>
                        ) : (
                             <p>Hồ sơ này đã được xử lý.</p>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default StaffReview;
   