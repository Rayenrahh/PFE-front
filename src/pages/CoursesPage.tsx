import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCourseStore } from '@/stores/courseStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  Search, Play, BookOpen, Grid3X3, List, ChevronLeft, ChevronRight, 
  Zap, Users, Clock, ArrowUpRight, Filter, X, TrendingUp, Award, Star
} from 'lucide-react'

const CoursesPage: React.FC = () => {
  const { courses, isLoading, fetchCourses, searchCourses } = useCourseStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'video' | 'document'>('all')
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'title'>('recent')
  const coursesPerPage = 12

  useEffect(() => {
    fetchCourses()
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      searchCourses(searchTerm)
    } else {
      fetchCourses()
    }
    setCurrentPage(1)
  }

  // Filtrer et trier les cours
  const filteredCourses = courses
    .filter((course) => {
      if (selectedFilter === 'all') return true
      if (selectedFilter === 'video') return course.contentType === 'VIDEO'
      if (selectedFilter === 'document') return course.contentType !== 'VIDEO'
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'recent') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      if (sortBy === 'popular') return (b.enrollments || 0) - (a.enrollments || 0)
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      return 0
    })

  // Pagination
  const indexOfLastCourse = currentPage * coursesPerPage
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage
  const currentCourses = filteredCourses.slice(indexOfFirstCourse, indexOfLastCourse)
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage)

  const CourseCard = ({ course, index }: { course: any; index: number }) => (
    <Link to={`/courses/${course.id}`}>
      <div className="group h-full rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 hover:shadow-lg">
        {/* Course Image */}
        <div className="relative h-48 bg-gradient-to-br from-slate-700 to-slate-900 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            {course.contentType === 'VIDEO' ? (
              <Play className="h-12 w-12 text-white/60 group-hover:text-white/80 transition-colors" />
            ) : (
              <BookOpen className="h-12 w-12 text-white/60 group-hover:text-white/80 transition-colors" />
            )}
          </div>

          {/* Badge */}
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/95 backdrop-blur-sm text-xs font-medium rounded-md text-slate-700 shadow-sm">
              {course.contentType === 'VIDEO' ? 'Video' : 'Document'}
            </span>
          </div>

          {/* Duration Badge */}
          {course.duration && (
            <div className="absolute bottom-3 left-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-black/50 backdrop-blur-sm text-xs font-medium rounded-md text-white">
                <Clock className="h-3 w-3" />
                {course.duration}
              </span>
            </div>
          )}
        </div>

        {/* Course Info */}
        <div className="p-5">
          <div className="mb-3">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {course.title}
            </h3>
          </div>

          <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mb-4">
            {course.description}
          </p>

          {/* Meta Info */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <Users className="h-4 w-4 text-slate-600 dark:text-slate-400" />
              </div>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {course.trainer?.firstName} {course.trainer?.lastName}
              </span>
            </div>
            {course.enrollments && (
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Users className="h-3 w-3" />
                <span>{course.enrollments}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )

  const CourseListItem = ({ course, index }: { course: any; index: number }) => (
    <Link to={`/courses/${course.id}`}>
      <div className="group rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md transition-all duration-300">
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="md:w-48 h-32 md:h-auto bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center flex-shrink-0">
            {course.contentType === 'VIDEO' ? (
              <Play className="h-10 w-10 text-white/60 group-hover:text-white/80 transition-colors" />
            ) : (
              <BookOpen className="h-10 w-10 text-white/60 group-hover:text-white/80 transition-colors" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 p-5">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-1">
                  {course.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {course.trainer?.firstName} {course.trainer?.lastName}
                  </span>
                  {course.duration && (
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {course.duration}
                    </span>
                  )}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-xs font-medium rounded-md text-slate-700 dark:text-slate-300 flex-shrink-0">
                {course.contentType === 'VIDEO' ? 'Video' : 'Document'}
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mb-3">
              {course.description}
            </p>
            <div className="flex items-center justify-end">
              <Button variant="ghost" size="sm" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700">
                View Details
                <ArrowUpRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                Course Library
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                Explore our collection of professional courses
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500">
              <TrendingUp className="h-4 w-4" />
              <span>{filteredCourses.length} courses available</span>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="space-y-4">
            {/* Search Bar */}
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search courses by title, topic, or instructor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-24 py-2.5 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 focus:border-indigo-300 dark:focus:border-indigo-700 rounded-lg"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => { setSearchTerm(''); setCurrentPage(1) }}
                    className="absolute right-20 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <Button 
                  type="submit" 
                  size="sm"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md px-3"
                >
                  Search
                </Button>
              </div>
            </form>

            {/* Filters Row */}
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Filter:</span>
                <div className="flex gap-1.5">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'video', label: 'Videos' },
                    { id: 'document', label: 'Documents' },
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => {
                        setSelectedFilter(filter.id as any)
                        setCurrentPage(1)
                      }}
                      className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        selectedFilter === filter.id
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="recent">Most Recent</option>
                  <option value="popular">Most Popular</option>
                  <option value="title">Alphabetical</option>
                </select>

                {/* View Mode Toggle */}
                <div className="flex gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md p-0.5">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                    title="Grid View"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded transition-colors ${
                      viewMode === 'list'
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                    title="List View"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Showing <span className="font-medium text-slate-900 dark:text-white">{indexOfFirstCourse + 1}</span> to{' '}
            <span className="font-medium text-slate-900 dark:text-white">{Math.min(indexOfLastCourse, filteredCourses.length)}</span> of{' '}
            <span className="font-medium text-slate-900 dark:text-white">{filteredCourses.length}</span> results
          </p>
        </div>

        {/* Courses Grid/List */}
        {isLoading ? (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
          }>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
                <Skeleton className="h-40 w-full rounded-lg mb-4" />
                <Skeleton className="h-5 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full mb-1" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        ) : currentCourses.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
              <Search className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
              No courses found
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
              {searchTerm 
                ? `No results match "${searchTerm}". Try adjusting your search or filters.`
                : 'No courses available in this category.'}
            </p>
            {(searchTerm || selectedFilter !== 'all') && (
              <Button 
                onClick={() => { setSearchTerm(''); setSelectedFilter('all'); fetchCourses(); setCurrentPage(1) }}
                variant="outline"
              >
                Clear all filters
              </Button>
            )}
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
          }>
            {currentCourses.map((course, idx) => (
              viewMode === 'grid' 
                ? <CourseCard key={course.id} course={course} index={idx} />
                : <CourseListItem key={course.id} course={course} index={idx} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && !isLoading && currentCourses.length > 0 && (
          <div className="mt-12 flex justify-center">
            <nav className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-2"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              <div className="flex gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (currentPage <= 3) {
                    pageNum = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = currentPage - 2 + i
                  }
                  
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-9 ${currentPage === pageNum ? 'bg-indigo-600 hover:bg-indigo-700' : ''}`}
                    >
                      {pageNum}
                    </Button>
                  )
                })}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-2"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </nav>
          </div>
        )}
      </div>
    </div>
  )
}

export default CoursesPage