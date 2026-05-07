import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'
import { inscriptionService } from '@/services/inscriptionService'
import { courseService } from '@/services/courseService'
import { Question, Quiz, Inscription } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Loader2, CheckCircle, XCircle, Award, ArrowLeft, ArrowRight } from 'lucide-react'

const QuizPage: React.FC = () => {
  const { inscriptionId } = useParams<{ inscriptionId: string }>()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { addNotification } = useUIStore()
  
  const [inscription, setInscription] = useState<Inscription | null>(null)
  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [result, setResult] = useState<{
    score: number
    totalQuestions: number
    percentage: number
    status: string
    message: string
    answerDetails: Record<number, boolean>
  } | null>(null)

  useEffect(() => {
    fetchQuizData()
  }, [inscriptionId])

  const fetchQuizData = async () => {
    setIsLoading(true)
    try {
      const insData = await inscriptionService.getInscriptionById(Number(inscriptionId))
      setInscription(insData)
      
      const quizData = await courseService.getCourseQuiz(insData.course.id)
      setQuiz(quizData)
      setQuestions(quizData.questions || [])
      
      const initialAnswers: Record<number, string> = {}
      quizData.questions?.forEach((q: Question) => {
        initialAnswers[q.id] = ''
      })
      setAnswers(initialAnswers)
    } catch (error) {
      console.error('Failed to fetch quiz:', error)
      addNotification('Failed to load quiz', 'error')
      navigate('/dashboard')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAnswerSelect = (questionId: number, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }))
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const handleSubmit = async () => {
    const unanswered = questions.filter(q => !answers[q.id])
    if (unanswered.length > 0) {
      addNotification(`Please answer all questions (${unanswered.length} remaining)`, 'error')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await inscriptionService.submitQuiz(Number(inscriptionId), answers)
      setResult(response)
      addNotification(response.message, response.status === 'COMPLETED' ? 'success' : 'error')
    } catch (error) {
      console.error('Failed to submit quiz:', error)
      addNotification('Failed to submit quiz', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getProgressPercentage = () => {
    const answered = Object.values(answers).filter(a => a !== '').length
    return (answered / questions.length) * 100
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    )
  }

  if (result) {
    const isPassed = result.status === 'COMPLETED'
    
    return (
      <div className="max-w-2xl mx-auto py-12">
        <Card className={`text-center ${isPassed ? 'border-green-500' : 'border-red-500'}`}>
          <CardHeader>
            {isPassed ? (
              <Award className="h-20 w-20 text-green-500 mx-auto mb-4" />
            ) : (
              <XCircle className="h-20 w-20 text-red-500 mx-auto mb-4" />
            )}
            <CardTitle className="text-2xl">
              {isPassed ? 'Congratulations!' : 'Quiz Completed'}
            </CardTitle>
            <CardDescription className="text-lg">
              {result.message}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
              <div className="text-4xl font-bold text-primary-500 mb-2">
                {result.score} / {result.totalQuestions}
              </div>
              <div className="text-lg text-gray-600 dark:text-gray-400">
                Score: {result.percentage}%
              </div>
              <Progress value={result.percentage} className="mt-4 h-3" />
              <div className="mt-4">
                {isPassed ? (
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    ✅ You passed! Certificate has been issued.
                  </span>
                ) : (
                  <span className="text-red-600 dark:text-red-400 font-semibold">
                    ❌ You need 50% to pass. Please try again.
                  </span>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center gap-4">
            <Button onClick={() => navigate('/dashboard')}>
              Go to Dashboard
            </Button>
            {isPassed && (
              <Button variant="outline" onClick={() => navigate('/certificates')}>
                View Certificate
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const progress = getProgressPercentage()

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">{quiz?.course.title} - Quiz</h1>
        <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
          <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
          <span>{Object.values(answers).filter(a => a !== '').length} of {questions.length} answered</span>
        </div>
        <Progress value={progress} className="mt-2 h-2" />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-primary-500 bg-primary-100 dark:bg-primary-900/30 px-3 py-1 rounded-full">
              Question {currentQuestionIndex + 1}
            </span>
          </div>
          <CardTitle className="text-xl">{currentQuestion?.text}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={answers[currentQuestion?.id] || ''}
            onValueChange={(value) => handleAnswerSelect(currentQuestion.id, value)}
            className="space-y-3"
          >
            {['A', 'B', 'C', 'D'].map((option) => {
              const optionKey = `option${option}` as keyof Question
              const optionText = currentQuestion?.[optionKey] as string
              
              return (
                <div
                  key={option}
                  className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <RadioGroupItem value={option} id={`option-${option}`} />
                  <Label htmlFor={`option-${option}`} className="flex-1 cursor-pointer font-normal">
                    <span className="font-semibold mr-2">{option}.</span>
                    {optionText}
                  </Label>
                </div>
              )
            })}
          </RadioGroup>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={handlePrevious} disabled={currentQuestionIndex === 0}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          
          {currentQuestionIndex === questions.length - 1 ? (
            <Button onClick={handleSubmit} disabled={isSubmitting} className="bg-green-600 hover:bg-green-700">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Quiz'
              )}
            </Button>
          ) : (
            <Button onClick={handleNext}>
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>

      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
        {questions.map((_, index) => {
          const isAnswered = answers[questions[index].id] !== ''
          const isCurrent = index === currentQuestionIndex
          
          return (
            <button
              key={index}
              onClick={() => setCurrentQuestionIndex(index)}
              className={`
                py-2 text-center rounded-lg transition-all
                ${isCurrent ? 'ring-2 ring-primary-500 scale-105' : ''}
                ${isAnswered 
                  ? 'bg-green-500 text-white hover:bg-green-600' 
                  : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600'
                }
              `}
            >
              {index + 1}
              {isAnswered && <CheckCircle className="inline ml-1 h-3 w-3" />}
            </button>
          )
        })}
      </div>

      {Object.values(answers).filter(a => a !== '').length !== questions.length && (
        <div className="mt-6 p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg text-yellow-800 dark:text-yellow-200 text-sm text-center">
          ⚠️ You have {questions.length - Object.values(answers).filter(a => a !== '').length} unanswered questions
        </div>
      )}
    </div>
  )
}

export default QuizPage