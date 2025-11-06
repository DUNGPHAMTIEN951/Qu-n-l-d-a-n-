import { Application, ApplicationStatus, ExamResult, Student, Staff, Role, CertificationSchedule, ExamResultWithStudentName } from '../types';

let students: Student[] = [
    { id: 'user1', studentId: 'SV001', name: 'Nguyễn Văn A', class: 'K65-CNTT', phone: '0987654321', email: 'sv001@humg.edu.vn', role: Role.STUDENT },
    { id: 'user2', studentId: 'SV002', name: 'Trần Thị B', class: 'K64-KT', phone: '0123456789', email: 'sv002@humg.edu.vn', role: Role.STUDENT },
    { id: 'user3', studentId: 'SV003', name: 'Lê Văn D', class: 'K65-DC', phone: '0111222333', email: 'sv003@humg.edu.vn', role: Role.STUDENT },
    { id: 'user4', studentId: 'SV004', name: 'Hoàng Thị E', class: 'K66-XD', phone: '0444555666', email: 'sv004@humg.edu.vn', role: Role.STUDENT },
    { id: 'user5', studentId: 'SV005', name: 'Đặng Minh F', class: 'K64-ATTT', phone: '0777888999', email: 'sv005@humg.edu.vn', role: Role.STUDENT },
    { id: 'user6', studentId: 'SV006', name: 'Bùi Thúy G', class: 'K65-MT', phone: '0999888777', email: 'sv006@humg.edu.vn', role: Role.STUDENT },
    { id: 'user7', studentId: 'SV007', name: 'Vũ Đức H', class: 'K66-CNTT', phone: '0666555444', email: 'sv007@humg.edu.vn', role: Role.STUDENT },
    { id: 'user8', studentId: 'SV008', name: 'Ngô Thị I', class: 'K64-KT', phone: '0333222111', email: 'sv008@humg.edu.vn', role: Role.STUDENT },
    { id: 'user9', studentId: 'SV009', name: 'Phan Thanh K', class: 'K65-DC', phone: '0123123123', email: 'sv009@humg.edu.vn', role: Role.STUDENT },
    { id: 'user10', studentId: 'SV010', name: 'Trịnh Văn L', class: 'K66-XD', phone: '0456456456', email: 'sv010@humg.edu.vn', role: Role.STUDENT },
    { id: 'user11', studentId: 'SV011', name: 'Mai Thị M', class: 'K64-ATTT', phone: '0789789789', email: 'sv011@humg.edu.vn', role: Role.STUDENT },
    { id: 'user12', studentId: 'SV012', name: 'Đỗ Bá N', class: 'K65-MT', phone: '0987987987', email: 'sv012@humg.edu.vn', role: Role.STUDENT },
];

let staff: Staff[] = [
    { id: 'staff1', staffId: 'NV01', name: 'Phạm Minh C', email: 'staff01@humg.edu.vn', role: Role.STAFF },
];

let examResults: ExamResult[] = [
    { id: 'res1', studentId: 'SV001', examName: 'CĐR Ngoại ngữ Lần 1 2024', score: 440, examDate: '2024-03-15' },
    { id: 'res2', studentId: 'SV001', examName: 'CĐR Ngoại ngữ Lần 2 2024', score: 550, examDate: '2024-06-20' },
    { id: 'res3', studentId: 'SV002', examName: 'CĐR Ngoại ngữ Lần 1 2024', score: 480, examDate: '2024-03-15' },
    { id: 'res4', studentId: 'SV003', examName: 'CĐR Ngoại ngữ Lần 2 2024', score: 460, examDate: '2024-06-20' },
    { id: 'res5', studentId: 'SV004', examName: 'CĐR Ngoại ngữ Lần 2 2024', score: 430, examDate: '2024-06-20' },
    { id: 'res6', studentId: 'SV005', examName: 'CĐR Ngoại ngữ Lần 1 2024', score: 510, examDate: '2024-03-15' },
    { id: 'res7', studentId: 'SV006', examName: 'CĐR Ngoại ngữ Lần 2 2024', score: 445, examDate: '2024-06-20' },
    { id: 'res8', studentId: 'SV007', examName: 'CĐR Ngoại ngữ Lần 2 2024', score: 600, examDate: '2024-06-20' },
    { id: 'res9', studentId: 'SV008', examName: 'CĐR Ngoại ngữ Lần 1 2024', score: 400, examDate: '2024-03-15' },
    { id: 'res10', studentId: 'SV010', examName: 'CĐR Ngoại ngữ Lần 2 2024', score: 480, examDate: '2024-06-20' },
    { id: 'res11', studentId: 'SV011', examName: 'CĐR Ngoại ngữ Lần 2 2024', score: 390, examDate: '2024-06-20' },
    { id: 'res12', studentId: 'SV012', examName: 'CĐR Ngoại ngữ Lần 1 2024', score: 520, examDate: '2024-03-15' },
];

let applications: Application[] = [
    { id: 'app1', studentId: 'SV002', studentName: 'Trần Thị B', examName: 'CĐR Ngoại ngữ Lần 1 2024', submissionDate: '2024-07-01', status: ApplicationStatus.APPROVED, highestScore: 480 },
    { id: 'app2', studentId: 'SV001', studentName: 'Nguyễn Văn A', examName: 'CĐR Ngoại ngữ Lần 2 2024', submissionDate: '2024-07-02', status: ApplicationStatus.APPROVED, highestScore: 550 },
    { id: 'app3', studentId: 'SV003', studentName: 'Lê Văn D', examName: 'CĐR Ngoại ngữ Lần 2 2024', submissionDate: '2024-07-03', status: ApplicationStatus.APPROVED, highestScore: 460 },
    { id: 'app4', studentId: 'SV004', studentName: 'Hoàng Thị E', examName: 'CĐR Ngoại ngữ Lần 2 2024', submissionDate: '2024-07-04', status: ApplicationStatus.REJECTED, highestScore: 430, rejectionReason: 'Điểm thi chưa đạt chuẩn.' },
    { id: 'app5', studentId: 'SV005', studentName: 'Đặng Minh F', examName: 'CĐR Ngoại ngữ Lần 1 2024', submissionDate: '2024-07-05', status: ApplicationStatus.PENDING, highestScore: 510 },
    { id: 'app6', studentId: 'SV006', studentName: 'Bùi Thúy G', examName: 'CĐR Ngoại ngữ Lần 2 2024', submissionDate: '2024-07-06', status: ApplicationStatus.PENDING, highestScore: 445 },
    { id: 'app7', studentId: 'SV007', studentName: 'Vũ Đức H', examName: 'CĐR Ngoại ngữ Lần 2 2024', submissionDate: '2024-07-07', status: ApplicationStatus.APPROVED, highestScore: 600 },
    { id: 'app8', studentId: 'SV008', studentName: 'Ngô Thị I', examName: 'CĐR Ngoại ngữ Lần 1 2024', submissionDate: '2024-07-08', status: ApplicationStatus.REJECTED, highestScore: 400, rejectionReason: 'Điểm thi chưa đạt chuẩn.' },
    { id: 'app9', studentId: 'SV009', studentName: 'Phan Thanh K', examName: 'CĐR Ngoại ngữ Lần 2 2024', submissionDate: '2024-07-09', status: ApplicationStatus.PENDING, highestScore: 0 },
    { id: 'app10', studentId: 'SV010', studentName: 'Trịnh Văn L', examName: 'CĐR Ngoại ngữ Lần 2 2024', submissionDate: '2024-07-10', status: ApplicationStatus.PENDING, highestScore: 480 },
    { id: 'app11', studentId: 'SV011', studentName: 'Mai Thị M', examName: 'CĐR Ngoại ngữ Lần 2 2024', submissionDate: '2024-07-11', status: ApplicationStatus.REJECTED, highestScore: 390, rejectionReason: 'Điểm thi chưa đạt chuẩn.' },
    { id: 'app12', studentId: 'SV012', studentName: 'Đỗ Bá N', examName: 'CĐR Ngoại ngữ Lần 1 2024', submissionDate: '2024-07-12', status: ApplicationStatus.APPROVED, highestScore: 520 },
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

const getStudentName = (studentId: string): string => {
    const student = students.find(s => s.studentId === studentId);
    return student ? student.name : 'Không rõ';
};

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
    },

    getExamResults: (): Promise<ExamResultWithStudentName[]> => {
        const resultsWithNames = examResults.map(res => ({
            ...res,
            studentName: getStudentName(res.studentId)
        }));
        return delay([...resultsWithNames].sort((a,b) => new Date(b.examDate).getTime() - new Date(a.examDate).getTime()));
    },

    addExamResult: (result: Omit<ExamResult, 'id'>): Promise<ExamResult> => {
        const newResult: ExamResult = {
            id: `res${examResults.length + 1}`,
            ...result
        };
        examResults.unshift(newResult);
        return delay(newResult);
    },

    updateExamResult: (updatedResult: ExamResult): Promise<ExamResult | null> => {
        const index = examResults.findIndex(r => r.id === updatedResult.id);
        if (index !== -1) {
            examResults[index] = { ...examResults[index], ...updatedResult };
            return delay(examResults[index]);
        }
        return delay(null);
    },

    deleteExamResult: (resultId: string): Promise<boolean> => {
        const initialLength = examResults.length;
        examResults = examResults.filter(r => r.id !== resultId);
        return delay(examResults.length < initialLength);
    },
};