import React from 'react';
import { Student } from '../../types';

interface StudentProfileProps {
    student: Student;
}

const StudentProfile: React.FC<StudentProfileProps> = ({ student }) => (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold text-gray-800 border-b pb-4 mb-6">Thông tin cá nhân</h3>
        <div className="space-y-4 text-gray-700">
            <div className="flex flex-wrap items-center">
                <label className="font-bold w-32 flex-shrink-0">Họ tên:</label> 
                <span>{student.name}</span>
            </div>
            <div className="flex flex-wrap items-center">
                <label className="font-bold w-32 flex-shrink-0">MSSV:</label> 
                <span>{student.studentId}</span>
            </div>
            <div className="flex flex-wrap items-center">
                <label className="font-bold w-32 flex-shrink-0">Lớp:</label> 
                <span>{student.class}</span>
            </div>
            <div className="flex flex-wrap items-center">
                <label className="font-bold w-32 flex-shrink-0">Email:</label> 
                <span>{student.email}</span>
            </div>
            <div className="flex flex-wrap items-center">
                <label className="font-bold w-32 flex-shrink-0">Số điện thoại:</label> 
                <span>{student.phone}</span>
            </div>
            <div className="pt-4 mt-4 border-t text-right">
                <button className="bg-brand-secondary hover:bg-brand-primary text-white font-bold py-2 px-6 rounded-lg transition-colors">
                    Chỉnh sửa
                </button>
            </div>
        </div>
    </div>
);

export default StudentProfile;
