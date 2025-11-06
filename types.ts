
export enum Role {
    STUDENT = 'STUDENT',
    STAFF = 'STAFF',
}

export enum ApplicationStatus {
    PENDING = 'Đang xử lý',
    APPROVED = 'Đã duyệt',
    REJECTED = 'Bị từ chối',
}

export interface User {
    id: string;
    name: string;
    role: Role;
    email: string;
}

export interface Student extends User {
    studentId: string;
    class: string;
    phone: string;
}

export interface Staff extends User {
    staffId: string;
}

export interface Application {
    id: string;
    studentId: string;
    studentName: string;
    examName: string;
    submissionDate: string;
    status: ApplicationStatus;
    highestScore?: number;
    rejectionReason?: string;
}

export interface ExamResult {
    id: string;
    studentId: string;
    examName: string;
    score: number;
    examDate: string;
}

export interface ExamResultWithStudentName extends ExamResult {
    studentName: string;
}

export interface CertificationSchedule {
    id: string;
    date: string;
    time: string;
    location: string;
    notes: string;
}