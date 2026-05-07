// src/services/quizService.ts
import api from './api';
import { 
  Quiz, 
  QuizSubmission, 
  QuizResult, 
  Inscription, 
  EnrollmentResponse 
} from '../types';

export const quizService = {
  /**
   * جلب الاختبار الخاص بدورة تدريبية معينة
   */
  async getQuizByCourse(courseId: number): Promise<Quiz> {
    const response = await api.get(`/courses/${courseId}/quiz`);
    return response.data;
  },

  /**
   * تسجيل المستخدم في دورة تدريبية (Enrollment)
   */
  async enrollCourse(courseId: number): Promise<EnrollmentResponse> {
    const response = await api.post(`/inscriptions/enroll/${courseId}`);
    return response.data;
  },

  /**
   * إرسال إجابات الاختبار للحصول على النتيجة
   */
  async submitQuiz(inscriptionId: number, answers: QuizSubmission): Promise<QuizResult> {
    const response = await api.post(`/inscriptions/submit-quiz/${inscriptionId}`, answers);
    return response.data;
  },

  /**
   * جلب قائمة الدورات التي سجل فيها المستخدم الحالي
   */
  async getMyEnrolledCourses(): Promise<Inscription[]> {
    const response = await api.get('/inscriptions/my-courses');
    return response.data;
  },

  /**
   * جلب تفاصيل تسجيل محدد (Inscription) بواسطة المعرف
   */
  async getInscription(id: number): Promise<Inscription> {
    const response = await api.get(`/inscriptions/${id}`);
    return response.data;
  },
};