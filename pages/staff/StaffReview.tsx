import React, { useState, useEffect } from 'react';
import { Application, ApplicationStatus } from '../../types';
import Modal from '../../components/Modal';
import { CheckCircleIcon, ClockIcon, XCircleIcon } from '../../components/Icons';

interface StaffReviewProps {
    applications: Application[];
    onApprove: (appId: string) => Promise<void>;
    onReject: (appId: string, reason: string) => Promise<void>;
}

const ITEMS_PER_PAGE = 10;
const PASSING_SCORE = 450;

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
    const [currentPage, setCurrentPage] = useState(1);
    const [autoApprove, setAutoApprove] = useState(false);
    const [isAutoApproving, setIsAutoApproving] = useState(false);

    useEffect(() => {
        if (autoApprove && !isAutoApproving) {
            const appsToApprove = applications.filter(app => 
                app.status === ApplicationStatus.PENDING && (app.highestScore || 0) >= PASSING_SCORE
            );

            if (appsToApprove.length > 0) {
                setIsAutoApproving(true);
                const approvePromises = appsToApprove.map(app => onApprove(app.id));
                Promise.all(approvePromises).finally(() => {
                    setIsAutoApproving(false);
                });
            }
        }
    }, [autoApprove, applications, onApprove, isAutoApproving]);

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

    useEffect(() => {
        setCurrentPage(1);
    }, [filter, search]);

    const totalPages = Math.ceil(filteredApplications.length / ITEMS_PER_PAGE);
    const paginatedApplications = filteredApplications.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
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
                    className="shadow-sm appearance-none border rounded w-full md:w-auto py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent"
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
                <div className="flex-grow flex items-center justify-start md:justify-end">
                    <label htmlFor="auto-approve-toggle" className="flex items-center cursor-pointer">
                      <div className="relative">
                        <input 
                          type="checkbox" 
                          id="auto-approve-toggle" 
                          className="sr-only" 
                          checked={autoApprove} 
                          onChange={(e) => setAutoApprove(e.target.checked)}
                          disabled={isAutoApproving}
                        />
                        <div className={`block w-14 h-8 rounded-full transition-colors ${autoApprove ? 'bg-brand-primary' : 'bg-gray-300'}`}></div>
                        <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${autoApprove ? 'transform translate-x-full' : ''}`}></div>
                      </div>
                      <div className="ml-3 text-gray-700 text-sm">
                        <span className="font-semibold">Tự động duyệt</span>
                        <p className="text-xs text-gray-500">Hồ sơ đủ điểm (≥ 450)</p>
                      </div>
                    </label>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">MSSV</th>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Họ tên</th>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày nộp</th>
                            <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700">
                        {paginatedApplications.length > 0 ? paginatedApplications.map((app, index) => (
                            <tr 
                                key={app.id} 
                                className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors duration-200 cursor-pointer`}
                                onClick={() => openModal(app)}
                            >
                                <td className="py-4 px-6 whitespace-nowrap">{app.studentId}</td>
                                <td className="py-4 px-6 whitespace-nowrap font-medium text-gray-900">{app.studentName}</td>
                                <td className="py-4 px-6 whitespace-nowrap">{new Date(app.submissionDate).toLocaleDateString('vi-VN')}</td>
                                <td className="py-4 px-6 whitespace-nowrap">{getStatusChip(app.status)}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={4} className="text-center py-10 text-gray-500">Không tìm thấy hồ sơ nào khớp.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            {totalPages > 1 && (
                <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gray-600">
                        Hiển thị {paginatedApplications.length} trên {filteredApplications.length} kết quả
                    </span>
                    <div className="inline-flex items-center">
                        <button
                            onClick={() => setCurrentPage(p => p - 1)}
                            disabled={currentPage === 1}
                            className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Trước
                        </button>
                        <span className="px-4 py-2 text-sm text-gray-700 bg-gray-50 border-t border-b border-gray-300">
                           Trang {currentPage} / {totalPages}
                        </span>
                        <button
                            onClick={() => setCurrentPage(p => p + 1)}
                            disabled={currentPage === totalPages}
                            className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Sau
                        </button>
                    </div>
                </div>
            )}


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
                            <h4 className="font-semibold text-gray-700">Điểm thi CĐR cao nhất đạt được</h4>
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
                             <div>
                                <h4 className="font-semibold text-gray-700 mb-2">Kết quả xử lý</h4>
                                <div className={`p-4 rounded-lg flex items-start space-x-3 ${
                                    selectedApp.status === ApplicationStatus.APPROVED 
                                        ? 'bg-green-50' 
                                        : 'bg-red-50'
                                }`}>
                                    {selectedApp.status === ApplicationStatus.APPROVED 
                                        ? <CheckCircleIcon className="w-6 h-6 text-status-approved flex-shrink-0" /> 
                                        : <XCircleIcon className="w-6 h-6 text-status-rejected flex-shrink-0" />}
                                    <div>
                                        <p className={`font-bold ${
                                            selectedApp.status === ApplicationStatus.APPROVED 
                                                ? 'text-status-approved' 
                                                : 'text-status-rejected'
                                        }`}>{selectedApp.status}</p>
                                        {selectedApp.status === ApplicationStatus.APPROVED ? (
                                            <p className="text-sm text-gray-600 mt-1">Sinh viên đã đủ điều kiện và hồ sơ đã được phê duyệt.</p>
                                        ) : null}
                                    </div>
                                </div>
                                
                                {selectedApp.status === ApplicationStatus.REJECTED && (
                                    <div className="mt-4">
                                        <label htmlFor="rejectionReasonDisplay" className="block text-gray-700 text-sm font-bold mb-2">Lý do từ chối:</label>
                                        <textarea
                                            id="rejectionReasonDisplay"
                                            value={selectedApp.rejectionReason || 'Không có lý do được cung cấp.'}
                                            readOnly
                                            className="shadow-sm appearance-none border rounded w-full py-2 px-3 text-gray-700 bg-gray-100 leading-tight focus:outline-none"
                                            rows={3}
                                        />
                                    </div>
                                )}

                                <div className="flex justify-end mt-6">
                                    <button onClick={closeModal} className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition-colors">
                                        Đóng
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default StaffReview;