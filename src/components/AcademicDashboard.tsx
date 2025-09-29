import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Calendar, 
  Target, 
  TrendingUp, 
  Award,
  LogOut,
  User,
  BarChart3,
  Newspaper,
  Settings,
  Plus,
  Eye,
  Edit,
  Clock,
  School,
  Trophy,
  FileText,
  Activity
} from 'lucide-react';
import { User as UserType, CurrentPage } from '../App';

interface AcademicDashboardProps {
  user: UserType;
  onNavigate: (page: CurrentPage) => void;
  onLogout: () => void;
}

export function AcademicDashboard({ user, onNavigate, onLogout }: AcademicDashboardProps) {
  const academicStats = [
    { label: 'Total Students', value: 1247, icon: <Users className="h-5 w-5" />, color: 'text-blue-600' },
    { label: 'Sports Programs', value: 18, icon: <BookOpen className="h-5 w-5" />, color: 'text-green-600' },
    { label: 'Upcoming Events', value: 12, icon: <Calendar className="h-5 w-5" />, color: 'text-orange-600' },
    { label: 'Certifications', value: 156, icon: <Award className="h-5 w-5" />, color: 'text-purple-600' }
  ];

  const recentActivities = [
    { 
      id: 1, 
      title: 'New sports scholarship applications received', 
      time: '1 hour ago',
      type: 'application'
    },
    { 
      id: 2, 
      title: 'Inter-university cricket match scheduled', 
      time: '3 hours ago',
      type: 'event'
    },
    { 
      id: 3, 
      title: 'Sports medicine workshop completed', 
      time: '1 day ago',
      type: 'workshop'
    },
    { 
      id: 4, 
      title: 'Annual sports meet planning initiated', 
      time: '2 days ago',
      type: 'planning'
    }
  ];

  const sportsPrograms = [
    {
      id: 1,
      name: 'Bachelor in Sports Science',
      students: 145,
      duration: '3 years',
      status: 'active'
    },
    {
      id: 2,
      name: 'Diploma in Sports Management',
      students: 89,
      duration: '1 year',
      status: 'active'
    },
    {
      id: 3,
      name: 'Certificate in Fitness Training',
      students: 234,
      duration: '6 months',
      status: 'enrollment-open'
    },
    {
      id: 4,
      name: 'Advanced Coaching Certification',
      students: 67,
      duration: '8 months',
      status: 'planning'
    }
  ];

  const departments = [
    { name: 'Physical Education', head: 'Dr. Rajesh Kumar', students: 342 },
    { name: 'Sports Medicine', head: 'Dr. Priya Sharma', students: 156 },
    { name: 'Sports Psychology', head: 'Prof. Amit Singh', students: 89 },
    { name: 'Kinesiology', head: 'Dr. Sunita Patel', students: 198 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'enrollment-open':
        return 'bg-blue-100 text-blue-800';
      case 'planning':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={user.profileImage} />
                <AvatarFallback className="bg-purple-100 text-purple-600">
                  {user.organizationName?.substring(0, 2) || 'AI'}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-medium">{user.organizationName || user.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {user.organizationType?.replace('_', ' ').toUpperCase()} • {user.district}, {user.state}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-purple-50 text-purple-600 border-purple-200">
                {user.tier} Institution
              </Badge>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('profile')}>
                <User className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={onLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {academicStats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                </div>
                <div className={stat.color}>
                  {stat.icon}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => onNavigate('event-proposals')}
                >
                  <Plus className="h-5 w-5" />
                  Event Proposals
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => onNavigate('players-management')}
                >
                  <Users className="h-5 w-5" />
                  Student Athletes
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => onNavigate('sports-management')}
                >
                  <BarChart3 className="h-5 w-5" />
                  Analytics
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => onNavigate('fitness-tests')}
                >
                  <Target className="h-5 w-5" />
                  Assessments
                </Button>
              </div>
            </Card>

            {/* Sports Programs */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3>Sports Programs</h3>
                <Button variant="ghost" size="sm" onClick={() => onNavigate('academics')}>
                  <Eye className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {sportsPrograms.map((program) => (
                  <div key={program.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">{program.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {program.students} students • {program.duration}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className={getStatusColor(program.status)}>
                        {program.status.replace('-', ' ')}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Department Overview */}
            <Card className="p-6">
              <h3 className="mb-4">Department Overview</h3>
              <div className="space-y-4">
                {departments.map((dept, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <School className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">{dept.name}</h4>
                        <p className="text-sm text-muted-foreground">Head: {dept.head}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{dept.students}</p>
                      <p className="text-sm text-muted-foreground">students</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Navigation Menu */}
            <Card className="p-6">
              <h3 className="mb-4">Academic Management</h3>
              <div className="space-y-2">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('sports-management')}
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Sports Analytics Dashboard
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('academics')}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Academic Programs
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('players-management')}
                >
                  <Users className="h-4 w-4 mr-2" />
                  Student Athletes Management
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('event-proposals')}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Event Proposals
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('fitness-tests')}
                >
                  <Target className="h-4 w-4 mr-2" />
                  Student Assessments
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('news')}
                >
                  <Newspaper className="h-4 w-4 mr-2" />
                  Academic News
                </Button>
              </div>
            </Card>

            {/* Recent Activities */}
            <Card className="p-6">
              <h3 className="mb-4">Recent Activities</h3>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{activity.title}</p>
                      <p className="text-xs text-muted-foreground flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Academic Achievements */}
            <Card className="p-6">
              <h3 className="mb-4">Academic Achievements</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Trophy className="h-8 w-8 text-yellow-500" />
                  <div>
                    <p className="font-medium">Excellence in Sports Education</p>
                    <p className="text-sm text-muted-foreground">National Award 2024</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <GraduationCap className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="font-medium">Accreditation Renewed</p>
                    <p className="text-sm text-muted-foreground">5-year extension granted</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="font-medium">Research Publication</p>
                    <p className="text-sm text-muted-foreground">12 papers published this year</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Performance Metrics */}
            <Card className="p-6">
              <h3 className="mb-4">Performance Metrics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Student Satisfaction</span>
                  <span className="text-sm font-medium">94%</span>
                </div>
                <Progress value={94} className="h-2" />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Employment Rate</span>
                  <span className="text-sm font-medium">87%</span>
                </div>
                <Progress value={87} className="h-2" />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Research Output</span>
                  <span className="text-sm font-medium">76%</span>
                </div>
                <Progress value={76} className="h-2" />
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}