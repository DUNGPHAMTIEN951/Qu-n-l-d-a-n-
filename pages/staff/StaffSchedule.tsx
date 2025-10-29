
import React, { useEffect, useState } from 'react';
import { CertificationSchedule } from '../../types';
import { api } from '../../services/mockApi';

const StaffSchedule: React.FC = () => {
    const [schedule, setSchedule] = useState<CertificationSchedule | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        date: '',
        time: '',
        location: '',
        notes: '',
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const fetchSchedule = async () => {
            setIsLoading(true);
            const data = await api.getSchedule();
            setSchedule(data);
            setFormData({
                date: data.date,
                time: data.time,
                location: data.location,
                notes: data.notes,
            });
            setIsLoading(false);
        };
        fetchSchedule();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        setIsSaving(true);
        const updatedSchedule = await api.updateSchedule(formData);
        setSchedule(updatedSchedule);
        setIsSaving(false);
        setIsEditing(false);
    };

    if (isLoading) {
        return <div className="text-center p-10">Đang tải lịch cấp chứng nhận...</div>;
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-4xl mx-auto">
            <h3 className="text-xl font-semibold text-gray-800 border-b pb-4 mb-4">Quản lý lịch cấp chứng nhận</h3>
            {isEditing ? (
                <div className="space-y-4">
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">Ngày cấp</label>
                        <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="shadow-sm border rounded w-full py-2 px-3"/>
                    </div>
                     <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">Thời gian</label>
                        <input type="text" name="time" value={formData.time} onChange={handleInputChange} className="shadow-sm border rounded w-full py-2 px-3"/>
                    </div>
                     <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">Địa điểm</label>
                        <input type="text" name="location" value={formData.location} onChange={handleInputChange} className="shadow-sm border rounded w-full py-2 px-3"/>
                    </div>
                     <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">Ghi chú</label>
                        <textarea name="notes" value={formData.notes} onChange={handleInputChange} className="shadow-sm border rounded w-full py-2 px-3" rows={3}></textarea>
                    </div>
                    <div className="flex justify-end gap-4">
                        <button onClick={() => setIsEditing(false)} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg">Hủy</button>
                        <button onClick={handleSave} disabled={isSaving} className="bg-brand-primary text-white font-bold py-2 px-4 rounded-lg disabled:bg-gray-400">
                            {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="text-lg"><strong>Ngày:</strong> {schedule && new Date(schedule.date).toLocaleDateString('vi-VN')}</div>
                    <div className="text-lg"><strong>Thời gian:</strong> {schedule?.time}</div>
                    <div className="text-lg"><strong>Địa điểm:</strong> {schedule?.location}</div>
                    <div className="text-lg"><strong>Ghi chú:</strong> <p className="text-gray-600 whitespace-pre-wrap">{schedule?.notes}</p></div>
                    <div className="text-right mt-6">
                        <button onClick={() => setIsEditing(true)} className="bg-brand-secondary hover:bg-brand-primary text-white font-bold py-2 px-6 rounded-lg">
                            Chỉnh sửa
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StaffSchedule;
   