import React, { useState, useEffect, useCallback } from 'react';
import { ExamResult, ExamResultWithStudentName } from '../../types';
import { api } from '../../services/mockApi';
import { PencilIcon, TrashIcon, UploadIcon } from '../../components/Icons';
import Modal from '../../components/Modal';

const StaffDataManagement: React.FC = () => {
    const [results, setResults] = useState<ExamResultWithStudentName[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [search, setSearch] = useState('');
    const [editingResult, setEditingResult] = useState<ExamResultWithStudentName | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [uploadMessage, setUploadMessage] = useState('');
    const [formData, setFormData] = useState({
        studentId: '',
        examName: 'CĐR Ngoại ngữ Lần 2 2024',
        score: '',
        examDate: new Date().toISOString().split('T')[0],
    });

    const fetchResults = useCallback(async () => {
        setIsLoading(true);
        const data = await api.getExamResults();
        setResults(data);
        setIsLoading(false);
    }, []);

    useEffect(() => {
        fetchResults();
    }, [fetchResults]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.studentId || !formData.score) {
            alert('Vui lòng điền đầy đủ MSSV và Điểm số.');
            return;
        }
        setIsSubmitting(true);
        await api.addExamResult({
            studentId: formData.studentId.toUpperCase(),
            examName: formData.examName,
            score: parseInt(formData.score, 10),
            examDate: formData.examDate,
        });
        setFormData({
            studentId: '',
            examName: 'CĐR Ngoại ngữ Lần 2 2024',
            score: '',
            examDate: new Date().toISOString().split('T')[0],
        });
        await fetchResults();
        setIsSubmitting(false);
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setUploadMessage(`Đang xử lý file "${file.name}"...`);
            setTimeout(() => {
                setUploadMessage(`File "${file.name}" đã được tải lên và xử lý thành công. (Mô phỏng)`);
                fetchResults();
            }, 2000);
        }
        e.target.value = '';
    };

    const handleEditClick = (result: ExamResultWithStudentName) => {
        setEditingResult(result);
        setIsEditModalOpen(true);
    };

    const handleDeleteClick = async (resultId: string) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa kết quả này không? Hành động này không thể hoàn tác.')) {
            await api.deleteExamResult(resultId);
            fetchResults();
        }
    };

    const handleUpdateResult = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingResult) {
            await api.updateExamResult(editingResult as ExamResult);
            setIsEditModalOpen(false);
            setEditingResult(null);
            fetchResults();
        }
    };
    
    const handleEditFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        if (editingResult) {
            setEditingResult({
                ...editingResult,
                [e.target.name]: e.target.name === 'score' ? parseInt(e.target.value, 10) : e.target.value
            });
        }
    };

    const filteredResults = results.filter(res =>
        res.studentId.toLowerCase().includes(search.toLowerCase()) ||
        res.studentName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-800 border-b pb-4 mb-4">Nhập liệu kết quả thủ công</h3>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                        <div>
                            <label htmlFor="studentId" className="block text-gray-700 text-sm font-bold mb-2">MSSV</label>
                            <input type="text" id="studentId" name="studentId" value={formData.studentId} onChange={handleInputChange} className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
                        </div>
                        <div>
                            <label htmlFor="examName" className="block text-gray-700 text-sm font-bold mb-2">Kỳ thi</label>
                            <select id="examName" name="examName" value={formData.examName} onChange={handleInputChange} className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent">
                                <option>CĐR Ngoại ngữ Lần 1 2024</option>
                                <option>CĐR Ngoại ngữ Lần 2 2024</option>
                                <option>CĐR Ngoại ngữ Lần 1 2025</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="score" className="block text-gray-700 text-sm font-bold mb-2">Điểm số</label>
                            <input type="number" id="score" name="score" value={formData.score} onChange={handleInputChange} className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
                        </div>
                        <div>
                            <label htmlFor="examDate" className="block text-gray-700 text-sm font-bold mb-2">Ngày thi</label>
                            <input type="date" id="examDate" name="examDate" value={formData.examDate} onChange={handleInputChange} className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
                        </div>
                        <div className="lg:col-span-1">
                            <button type="submit" disabled={isSubmitting} className="w-full bg-brand-primary hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 disabled:bg-gray-400">
                                {isSubmitting ? 'Đang lưu...' : 'Lưu kết quả'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-800 border-b pb-4 mb-4">Tải lên file dữ liệu (.xlsx, .csv)</h3>
                <p className="text-gray-600 text-sm mb-4">
                    Tải lên file kết quả thi theo mẫu định dạng chuẩn. Hệ thống sẽ tự động đọc và nhập hàng loạt dữ liệu.<br />
                    File mẫu cần có các cột: <strong>studentId, examName, score, examDate</strong>.
                </p>
                <div className="flex items-center gap-4">
                    <label htmlFor="file-upload" className="inline-flex items-center bg-white border border-gray-300 hover:bg-gray-100 text-gray-800 font-bold py-2 px-4 rounded-lg cursor-pointer transition-colors">
                        <UploadIcon className="w-5 h-5 mr-2" />
                        <span>Choose File</span>
                    </label>
                    <input id="file-upload" type="file" className="hidden" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" onChange={handleFileUpload} />
                    {uploadMessage && <span className="text-sm text-green-700">{uploadMessage}</span>}
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex flex-wrap gap-4 items-center justify-between border-b pb-4 mb-4">
                    <h3 className="text-xl font-semibold text-gray-800">Tìm kiếm và Chỉnh sửa kết quả</h3>
                    <input 
                        type="text" 
                        placeholder="Tìm theo MSSV hoặc Họ tên..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="shadow-sm appearance-none border rounded w-full md:w-1/3 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-brand-accent"
                    />
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">MSSV</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Họ tên</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kỳ thi</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Điểm</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày thi</th>
                                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hành động</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {isLoading ? (
                                <tr><td colSpan={6} className="text-center py-10">Đang tải dữ liệu...</td></tr>
                            ) : filteredResults.map((res, index) => (
                                <tr key={res.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                    <td className="py-4 px-6 whitespace-nowrap font-medium text-gray-900">{res.studentId}</td>
                                    <td className="py-4 px-6 whitespace-nowrap">{res.studentName}</td>
                                    <td className="py-4 px-6 whitespace-nowrap">{res.examName}</td>
                                    <td className="py-4 px-6 whitespace-nowrap font-bold text-brand-primary">{res.score}</td>
                                    <td className="py-4 px-6 whitespace-nowrap">{new Date(res.examDate).toLocaleDateString('vi-VN')}</td>
                                    <td className="py-4 px-6 whitespace-nowrap space-x-2">
                                        <button onClick={() => handleEditClick(res)} title="Chỉnh sửa" className="text-blue-600 hover:text-blue-900 p-1"><PencilIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleDeleteClick(res.id)} title="Xóa" className="text-red-600 hover:text-red-900 p-1"><TrashIcon className="w-5 h-5"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title={`Chỉnh sửa kết quả thi #${editingResult?.id}`}>
                {editingResult && (
                    <form onSubmit={handleUpdateResult} className="space-y-4">
                         <div>
                            <label htmlFor="editStudentId" className="block text-gray-700 text-sm font-bold mb-2">MSSV</label>
                            <input type="text" id="editStudentId" name="studentId" value={editingResult.studentId} onChange={handleEditFormChange} className="shadow-sm bg-gray-100 border rounded w-full py-2 px-3 text-gray-700" readOnly />
                        </div>
                        <div>
                            <label htmlFor="editExamName" className="block text-gray-700 text-sm font-bold mb-2">Kỳ thi</label>
                            <select id="editExamName" name="examName" value={editingResult.examName} onChange={handleEditFormChange} className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-accent">
                                <option>CĐR Ngoại ngữ Lần 1 2024</option>
                                <option>CĐR Ngoại ngữ Lần 2 2024</option>
                                <option>CĐR Ngoại ngữ Lần 1 2025</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="editScore" className="block text-gray-700 text-sm font-bold mb-2">Điểm số</label>
                            <input type="number" id="editScore" name="score" value={editingResult.score} onChange={handleEditFormChange} className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
                        </div>
                        <div>
                            <label htmlFor="editExamDate" className="block text-gray-700 text-sm font-bold mb-2">Ngày thi</label>
                            <input type="date" id="editExamDate" name="examDate" value={editingResult.examDate} onChange={handleEditFormChange} className="shadow-sm border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-accent" required />
                        </div>
                        <div className="flex justify-end gap-4 pt-4">
                            <button type="button" onClick={() => setIsEditModalOpen(false)} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">Hủy</button>
                            <button type="submit" className="bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-800">Lưu thay đổi</button>
                        </div>
                    </form>
                )}
            </Modal>
        </div>
    );
};

export default StaffDataManagement;