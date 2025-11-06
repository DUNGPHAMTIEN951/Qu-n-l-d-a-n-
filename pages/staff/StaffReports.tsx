import React, { useState } from 'react';
import { Application, ApplicationStatus } from '../../types';
import { DownloadIcon } from '../../components/Icons';
import Modal from '../../components/Modal';

interface StaffReportsProps {
    applications: Application[];
}

const StaffReports: React.FC<StaffReportsProps> = ({ applications }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [confirmAction, setConfirmAction] = useState<(() => void) | null>(null);
    const [modalTitle, setModalTitle] = useState('');
    const [modalMessage, setModalMessage] = useState('');

    const downloadCSV = (data: any[], filename: string) => {
        if (data.length === 0) {
            alert("Không có dữ liệu để xuất.");
            return;
        }
        
        const headers = Object.keys(data[0]);
        // Add UTF-8 BOM for Excel compatibility with special characters
        const BOM = '\uFEFF';
        const csvContent = [
            headers.join(','),
            ...data.map(row => 
                headers.map(header => {
                    let field = row[header] === null || row[header] === undefined ? '' : String(row[header]);
                    // Escape commas, double quotes, and newlines
                    if (field.includes(',') || field.includes('"') || field.includes('\n')) {
                        field = `"${field.replace(/"/g, '""')}"`;
                    }
                    return field;
                }).join(',')
            )
        ].join('\n');

        const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleExportAll = () => {
        const dataToExport = applications.map(app => ({
            'Mã hồ sơ': app.id,
            'MSSV': app.studentId,
            'Họ và tên': app.studentName,
            'Kỳ thi': app.examName,
            'Ngày nộp': new Date(app.submissionDate).toLocaleDateString('vi-VN'),
            'Trạng thái': app.status,
            'Điểm cao nhất': app.highestScore,
            'Lý do từ chối': app.rejectionReason || '',
        }));
        downloadCSV(dataToExport, 'bao_cao_tong_the_ho_so.csv');
    };

    const handleExportApproved = () => {
        const approvedApps = applications.filter(app => app.status === ApplicationStatus.APPROVED);
        const dataToExport = approvedApps.map(app => ({
            'MSSV': app.studentId,
            'Họ và tên': app.studentName,
            'Kỳ thi': app.examName,
            'Ngày nộp': new Date(app.submissionDate).toLocaleDateString('vi-VN'),
            'Điểm cao nhất': app.highestScore,
        }));
        downloadCSV(dataToExport, 'danh_sach_du_dieu_kien.csv');
    };

    const openConfirmationModal = (actionType: 'all' | 'approved') => {
        if (actionType === 'all') {
            setModalTitle("Xác nhận xuất báo cáo tổng thể");
            setModalMessage("Bạn có chắc chắn muốn tải xuống báo cáo chi tiết của tất cả các hồ sơ không?");
            setConfirmAction(() => handleExportAll);
        } else {
            setModalTitle("Xác nhận xuất báo cáo đủ điều kiện");
            setModalMessage("Bạn có chắc chắn muốn tải xuống danh sách sinh viên có hồ sơ đã được phê duyệt không?");
            setConfirmAction(() => handleExportApproved);
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setConfirmAction(null);
    };

    const handleConfirm = () => {
        if (confirmAction) {
            confirmAction();
        }
        closeModal();
    };

    return (
        <>
            <div className="space-y-8 max-w-4xl mx-auto">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold text-gray-800">Báo cáo tổng thể hồ sơ</h3>
                    <p className="text-gray-600 my-3">
                        Xuất file CSV chứa thông tin chi tiết của tất cả các hồ sơ đã nộp trên hệ thống,
                        bao gồm cả các hồ sơ đã được duyệt, bị từ chối và đang chờ xử lý.
                    </p>
                    <button 
                        onClick={() => openConfirmationModal('all')} 
                        className="inline-flex items-center bg-brand-secondary hover:bg-brand-primary text-white font-bold py-2 px-4 rounded-lg transition-colors"
                    >
                        <DownloadIcon className="w-5 h-5 mr-2" />
                        Xuất danh sách hồ sơ (CSV)
                    </button>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold text-gray-800">Báo cáo sinh viên đủ điều kiện</h3>
                    <p className="text-gray-600 my-3">
                        Xuất file CSV chỉ chứa danh sách sinh viên có hồ sơ đã được phê duyệt, đủ điều kiện cấp chứng nhận.
                        Danh sách này có thể được sử dụng để chuẩn bị cho việc in và cấp chứng nhận.
                    </p>
                    <button 
                        onClick={() => openConfirmationModal('approved')} 
                        className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                    >
                        <DownloadIcon className="w-5 h-5 mr-2" />
                        Xuất danh sách đủ điều kiện (CSV)
                    </button>
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={modalTitle}>
                <div>
                    <p className="text-gray-600 mb-6">{modalMessage}</p>
                    <div className="flex justify-end gap-4">
                        <button
                            onClick={closeModal}
                            className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                            Hủy
                        </button>
                        <button
                            onClick={handleConfirm}
                            className="bg-brand-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-800 transition-colors"
                        >
                            Xác nhận
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default StaffReports;