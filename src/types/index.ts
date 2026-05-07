export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  role: 'ROLE_USER' | 'ROLE_TRAINER' | 'ROLE_ADMIN' | 'ROLE_SUPER_ADMIN'
  company?: Company
  companyName?: string
}

export interface Company {
  id: number
  companyName: string
  companyAddress: string
  companyDescription: string
  companyEmail: string
  companyFax: string
  statue: string
  companyLogo: string
  createdDate: string
}

export interface Course {
  id: number
  title: string
  description: string
  contentUrl: string
  contentType: 'VIDEO' | 'DOCUMENT'
  trainer: User
  company: Company
  createdAt: string
  studentCount?: number
  certificateCount?: number
}

export interface Question {
  id: number
  text: string
  optionA: string
  optionB: string
  optionC: string
  optionD: string
  correctAnswer: string
}

export interface Quiz {
  id: number
  course: Course
  questions: Question[]
}

export interface Inscription {
  id: number
  user: User
  course: Course
  enrollmentDate: string
  status: 'ENROLLED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED'
  score: number
}

export interface Certificate {
  id: number
  title: string
  certificateSerialNumber: string
  issueDate: string
  user: User
  course: Course
  company: Company
}

// --- Auth Types ---
export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  role: string
  company?: { id: number }
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  email: string
  role: string
}

// --- API Request/DTO Types (المعدلة لحل الأخطاء) ---

export interface CompanyRequest {
  companyName: string
  companyAddress: string
  companyDescription: string
  companyEmail: string
  companyFax: string
  statue: string
  companyLogo: string
}

// هنا نستخدم Omit لحذف id لأن السيرفر هو من يولده، ونضيف password لإنشاء الحساب
export interface CompanyWithAdminDTO {
  companyRequest: CompanyRequest
  admin: Omit<User, 'id'> & { password?: string }
}

// نوع خاص لإضافة مدرب جديد
export interface AddTrainerRequest extends Omit<User, 'id'> {
  password?: string;
}

export interface CreateCourseRequest {
  title: string
  description: string
  contentUrl: string
  contentType: 'VIDEO' | 'DOCUMENT'
}
export interface QuizSubmission {
    questionId: number;
    selectedOptionId: number;
    // يمكنك إضافة حقول أخرى إذا كان الـ Backend يتطلب مصفوفة إجابات مثلاً
}

// إضافة تعريف نتيجة الاختبار
export interface QuizResult {
    score: number;
    totalQuestions: number;
    passed: boolean;
    feedback?: string;
}

// إضافة تعريف استجابة التسجيل في دورة
export interface EnrollmentResponse {
    id: number;
    enrollmentDate: string;
    status: string;
    courseId: number;
    userId: number;
}

