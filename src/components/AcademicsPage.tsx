import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  ArrowLeft, 
  BookOpen, 
  GraduationCap, 
  Trophy, 
  Calendar,
  Clock,
  Users,
  Star,
  Play,
  Download,
  Award,
  Target,
  CheckCircle,
  Search,
  Filter,
  MapPin,
  Video,
  FileText,
  Zap,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { User as UserType, CurrentPage } from '../App';

interface AcademicsPageProps {
  user: UserType;
  onBack: () => void;
  onNavigate: (page: CurrentPage) => void;
}

export function AcademicsPage({ user, onBack, onNavigate }: AcademicsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const courses = [
    {
      id: 'course_001',
      title: 'Sports Science Fundamentals',
      description: 'Comprehensive introduction to sports science, biomechanics, and exercise physiology',
      category: 'Sports Science',
      level: 'Beginner',
      duration: '8 weeks',
      instructor: 'Dr. Rajesh Kumar',
      instructorImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=instructor1',
      institution: 'National Institute of Sports',
      rating: 4.8,
      students: 1247,
      modules: 12,
      assignments: 8,
      progress: 0,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      featured: true,
      certification: true,
      price: 'Free'
    },
    {
      id: 'course_002',
      title: 'Coaching Psychology & Leadership',
      description: 'Advanced course on sports psychology, team dynamics, and leadership in athletics',
      category: 'Coaching',
      level: 'Intermediate',
      duration: '10 weeks',
      instructor: 'Prof. Priya Sharma',
      instructorImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=instructor2',
      institution: 'SAI Academy',
      rating: 4.9,
      students: 892,
      modules: 15,
      assignments: 10,
      progress: 35,
      image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80',
      featured: false,
      certification: true,
      price: '₹2,999'
    },
    {
      id: 'course_003',
      title: 'Nutrition for Athletic Performance',
      description: 'Learn about sports nutrition, dietary planning, and performance optimization',
      category: 'Nutrition',
      level: 'Beginner',
      duration: '6 weeks',
      instructor: 'Dr. Sneha Reddy',
      instructorImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=instructor3',
      institution: 'Sports Nutrition Institute',
      rating: 4.7,
      students: 654,
      modules: 10,
      assignments: 6,
      progress: 0,
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80',
      featured: false,
      certification: true,
      price: '₹1,999'
    },
    {
      id: 'course_004',
      title: 'Advanced Athletic Training Methods',
      description: 'Professional-level training techniques and methodologies for elite athletes',
      category: 'Training',
      level: 'Advanced',
      duration: '12 weeks',
      instructor: 'Coach Arjun Singh',
      instructorImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=instructor4',
      institution: 'Elite Sports Academy',
      rating: 4.9,
      students: 234,
      modules: 18,
      assignments: 12,
      progress: 0,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      featured: true,
      certification: true,
      price: '₹5,999'
    }
  ];

  const scholarships = [
    {
      id: 'scholarship_001',
      name: 'Excellence in Sports Scholarship',
      description: 'Full tuition coverage for outstanding athletes pursuing sports education',
      amount: '₹50,000',
      eligibility: 'National level athletes, Age 16-25',
      deadline: '2025-02-15',
      institution: 'Sports Authority of India',
      slots: 50,
      applied: 234
    },
    {
      id: 'scholarship_002',
      name: 'Rural Sports Development Grant',
      description: 'Financial support for athletes from rural backgrounds',
      amount: '₹25,000',
      eligibility: 'Rural athletes, State level minimum',
      deadline: '2025-01-31',
      institution: 'Ministry of Sports',
      slots: 100,
      applied: 89
    }
  ];

  const webinars = [
    {
      id: 'webinar_001',
      title: 'Mental Preparation for Competitive Sports',
      speaker: 'Dr. Mental Coach',
      date: '2025-01-05',
      time: '18:00 IST',
      duration: '90 minutes',
      registered: 1250,
      category: 'Sports Psychology',
      status: 'upcoming'
    },
    {
      id: 'webinar_002',
      title: 'Injury Prevention and Recovery',
      speaker: 'Dr. Sports Medicine',
      date: '2025-01-08',
      time: '16:00 IST',
      duration: '60 minutes',
      registered: 890,
      category: 'Sports Medicine',
      status: 'upcoming'
    }
  ];

  const certifications = [
    {
      id: 'cert_001',
      name: 'Certified Athletic Trainer',
      issuer: 'Sports Authority of India',
      level: 'Professional',
      duration: '6 months',
      requirements: 'Complete 4 core courses + practical assessment',
      recognition: 'Government Recognized',
      badge: '🏆'
    },
    {
      id: 'cert_002',
      name: 'Youth Sports Coach',
      issuer: 'National Sports Federation',
      level: 'Entry Level',
      duration: '3 months',
      requirements: 'Complete 2 courses + coaching practicum',
      recognition: 'Industry Standard',
      badge: '🥉'
    }
  ];

  const academicStats = {
    coursesCompleted: user.role === 'athlete' ? 3 : 12,
    certificationsEarned: user.role === 'athlete' ? 1 : 5,
    studyHours: user.role === 'athlete' ? 45 : 180,
    currentGPA: user.role === 'athlete' ? 8.7 : 9.2,
    scholarshipAmount: user.role === 'athlete' ? 25000 : 0
  };

  const CourseCard = ({ course }: { course: any }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-48 object-cover"
        />
        {course.featured && (
          <Badge className="absolute top-2 left-2 bg-yellow-500 text-yellow-900">
            <Star className="h-3 w-3 mr-1" />
            Featured
          </Badge>
        )}
        <Badge className="absolute top-2 right-2 bg-blue-500 text-white">
          {course.level}
        </Badge>
        {course.progress > 0 && (
          <div className="absolute bottom-2 left-2 right-2">
            <Progress value={course.progress} className="h-2" />
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="line-clamp-2">{course.title}</h3>
          <Badge variant="outline">{course.category}</Badge>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {course.description}
        </p>
        
        <div className="flex items-center space-x-4 mb-4">
          <Avatar className="h-8 w-8">
            <AvatarImage src={course.instructorImage} />
            <AvatarFallback>{course.instructor[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="text-sm">{course.instructor}</div>
            <div className="text-xs text-muted-foreground">{course.institution}</div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Clock className="h-4 w-4 mr-1 text-muted-foreground" />
            </div>
            <div>{course.duration}</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Users className="h-4 w-4 mr-1 text-muted-foreground" />
            </div>
            <div>{course.students}</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Star className="h-4 w-4 mr-1 text-yellow-500" />
            </div>
            <div>{course.rating}</div>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg">{course.price}</div>
          {course.certification && (
            <Badge variant="secondary">
              <Award className="h-3 w-3 mr-1" />
              Certificate
            </Badge>
          )}
        </div>
        
        <Button className="w-full">
          {course.progress > 0 ? 'Continue Learning' : 'Enroll Now'}
        </Button>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <h1>Sports Academics</h1>
              <Badge variant="outline">Education & Certification</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline">
                <GraduationCap className="h-4 w-4 mr-2" />
                My Courses
              </Button>
              <Button variant="outline">
                <Trophy className="h-4 w-4 mr-2" />
                Certifications
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-8 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-white mb-4">Advance Your Sports Career Through Education</h2>
            <p className="text-purple-100 mb-6">
              Access world-class sports education, earn certifications, and build expertise with courses designed by industry leaders.
            </p>
            <div className="flex space-x-4">
              <Button variant="secondary">
                <BookOpen className="h-4 w-4 mr-2" />
                Browse Courses
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
                Apply for Scholarship
              </Button>
            </div>
          </div>
        </div>

        {/* Academic Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card className="p-6 text-center">
            <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl mb-1">{academicStats.coursesCompleted}</div>
            <div className="text-sm text-muted-foreground">Courses Completed</div>
          </Card>
          
          <Card className="p-6 text-center">
            <Award className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
            <div className="text-2xl mb-1">{academicStats.certificationsEarned}</div>
            <div className="text-sm text-muted-foreground">Certifications</div>
          </Card>
          
          <Card className="p-6 text-center">
            <Clock className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl mb-1">{academicStats.studyHours}h</div>
            <div className="text-sm text-muted-foreground">Study Hours</div>
          </Card>
          
          <Card className="p-6 text-center">
            <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl mb-1">{academicStats.currentGPA}</div>
            <div className="text-sm text-muted-foreground">Current GPA</div>
          </Card>
          
          <Card className="p-6 text-center">
            <Trophy className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl mb-1">₹{(academicStats.scholarshipAmount / 1000).toFixed(0)}K</div>
            <div className="text-sm text-muted-foreground">Scholarship</div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search courses, instructors, topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="sports-science">Sports Science</SelectItem>
                <SelectItem value="coaching">Coaching</SelectItem>
                <SelectItem value="nutrition">Nutrition</SelectItem>
                <SelectItem value="training">Training</SelectItem>
                <SelectItem value="psychology">Psychology</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </Card>

        <Tabs defaultValue="courses">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="scholarships">Scholarships</TabsTrigger>
            <TabsTrigger value="webinars">Webinars</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="certifications" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert) => (
                <Card key={cert.id} className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="text-4xl">{cert.badge}</div>
                    <div className="flex-1">
                      <h3 className="mb-2">{cert.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Issued by {cert.issuer}
                      </p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span>Level:</span>
                          <Badge variant="outline">{cert.level}</Badge>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Duration:</span>
                          <span>{cert.duration}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Recognition:</span>
                          <span className="text-green-600">{cert.recognition}</span>
                        </div>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mb-4">
                        Requirements: {cert.requirements}
                      </p>
                      
                      <Button className="w-full">
                        Start Certification Path
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="scholarships" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {scholarships.map((scholarship) => (
                <Card key={scholarship.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3>{scholarship.name}</h3>
                    <Badge variant="outline" className="bg-green-100 text-green-800">
                      {scholarship.amount}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4">
                    {scholarship.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                      {scholarship.eligibility}
                    </div>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                      Deadline: {new Date(scholarship.deadline).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-purple-600" />
                      {scholarship.institution}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-muted-foreground">
                      {scholarship.applied}/{scholarship.slots} applied
                    </span>
                    <Progress 
                      value={(scholarship.applied / scholarship.slots) * 100} 
                      className="w-24 h-2"
                    />
                  </div>
                  
                  <Button className="w-full">
                    Apply Now
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="webinars" className="mt-6">
            <div className="space-y-4">
              {webinars.map((webinar) => (
                <Card key={webinar.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                        <Video className="h-6 w-6 text-red-600" />
                      </div>
                      <div>
                        <h3 className="mb-1">{webinar.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          by {webinar.speaker}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {new Date(webinar.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {webinar.time}
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {webinar.registered} registered
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <Badge variant="outline" className="mb-2">
                        {webinar.category}
                      </Badge>
                      <div>
                        <Button>
                          {webinar.status === 'upcoming' ? 'Register' : 'Watch Recording'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="resources" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <FileText className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="mb-2">Study Materials</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Access comprehensive study guides, research papers, and reference materials
                </p>
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Browse Library
                </Button>
              </Card>

              <Card className="p-6">
                <Video className="h-12 w-12 text-red-600 mb-4" />
                <h3 className="mb-2">Video Library</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Watch training videos, technique demonstrations, and expert interviews
                </p>
                <Button variant="outline" className="w-full">
                  <Play className="h-4 w-4 mr-2" />
                  Watch Videos
                </Button>
              </Card>

              <Card className="p-6">
                <BarChart3 className="h-12 w-12 text-green-600 mb-4" />
                <h3 className="mb-2">Research Hub</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Latest research findings, case studies, and sports science publications
                </p>
                <Button variant="outline" className="w-full">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Explore Research
                </Button>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}