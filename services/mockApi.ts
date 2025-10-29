
import { Application, ApplicationStatus, ExamResult, Student, Staff, Role, CertificationSchedule } from '../types';

let students: Student[] = [
    { id: 'user1', studentId: 'SV001', name: 'Nguyễn Văn A', class: 'K65-CNTT', phone: '0987654321', email: 'sv001@humg.edu.vn', role: Role.STUDENT },
    { id: 'user2', studentId: 'SV002', name: 'Trần Thị B', class: 'K64-KT', phone: '0123456789', email: 'sv002@humg.edu.vn', role: Role.STUDENT },
];

let staff: Staff[] = [
    { id: 'staff1', staffId: 'NV01', name: 'Phạm Minh C', email: 'staff01@humg.edu.vn', role: Role.STAFF },
];

let examResults: ExamResult[] = [
    { id: 'res1', studentId: 'SV001', examName: 'CĐR Ngoại ngữ Lần 1 2024', score: 440, examDate: '2024-03-15' },
    { id: 'res2', studentId: 'SV001', examName: 'CĐR Ngoại ngữ Lần 2 2024', score: 550, examDate: '2024-06-20' },
    { id: 'res3', studentId: 'SV002', examName: 'CĐR Ngoại ngữ Lần 1 2024', score: 480, examDate: '2024-03-15' },
];

let applications: Application[] = [
    { id: 'app1', studentId: 'SV002', studentName: 'Trần Thị B', examName: 'CĐR Ngoại ngữ Lần 1 2024', submissionDate: '2024-07-01', status: ApplicationStatus.APPROVED, highestScore: 480 },
];

let schedule: CertificationSchedule = {
    id: 'sched1',
    date: '2024-10-25',
    time: '09:00 - 11:00',
    location: 'Phòng A202, Tòa nhà A',
    notes: 'Sinh viên vui lòng mang theo thẻ sinh viên khi đến nhận chứng nhận.'
};

const PASSING_SCORE = 450;

const delay = <T,>(data: T, ms = 500): Promise<T> => new Promise(resolve => setTimeout(() => resolve(data), ms));

export const api = {
    login: (username: string, password: string): Promise<Student | Staff | null> => {
        if (username.startsWith('sv')) {
            const student = students.find(s => s.email.split('@')[0] === username);
            return delay(student || null);
        }
        if (username.startsWith('staff')) {
            const staffMember = staff.find(s => s.email.split('@')[0] === username);
            return delay(staffMember || null);
        }
        return delay(null);
    },

    getStudentApplications: (studentId: string): Promise<Application[]> => {
        return delay(applications.filter(app => app.studentId === studentId));
    },

    submitApplication: (student: Student, examName: string): Promise<Application> => {
        const studentResults = examResults.filter(r => r.studentId === student.studentId);
        const highestScore = Math.max(0, ...studentResults.map(r => r.score));

        const newApp: Application = {
            id: `app${applications.length + 1}`,
            studentId: student.studentId,
            studentName: student.name,
            examName: examName,
            submissionDate: new Date().toISOString().split('T')[0],
            status: ApplicationStatus.PENDING,
            highestScore,
        };
        
        // Auto-approve if score is sufficient
        if (highestScore >= PASSING_SCORE) {
            newApp.status = ApplicationStatus.APPROVED;
        } else {
            newApp.status = ApplicationStatus.REJECTED;
            newApp.rejectionReason = "Điểm thi chưa đạt chuẩn.";
        }
        
        applications.push(newApp);
        return delay(newApp);
    },

    getAllApplications: (): Promise<Application[]> => {
        return delay([...applications].sort((a,b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime()));
    },

    approveApplication: (appId: string): Promise<Application> => {
        const app = applications.find(a => a.id === appId);
        if (app) {
            app.status = ApplicationStatus.APPROVED;
            app.rejectionReason = undefined;
        }
        return delay(app!);
    },

    rejectApplication: (appId: string, reason: string): Promise<Application> => {
        const app = applications.find(a => a.id === appId);
        if (app) {
            app.status = ApplicationStatus.REJECTED;
            app.rejectionReason = reason;
        }
        return delay(app!);
    },

    getSchedule: (): Promise<CertificationSchedule> => {
        return delay(schedule);
    },

    updateSchedule: (newSchedule: Omit<CertificationSchedule, 'id'>): Promise<CertificationSchedule> => {
        schedule = { ...schedule, ...newSchedule };
        return delay(schedule);
    }
};

   