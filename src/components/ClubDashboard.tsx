import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import { 
  Users, 
  Trophy, 
  Calendar, 
  Target, 
  TrendingUp, 
  Award,
  LogOut,
  User,
  BarChart3,
  BookOpen,
  Newspaper,
  Settings,
  Plus,
  Eye,
  Edit,
  Clock
} from 'lucide-react';
import { User as UserType, CurrentPage } from '../App';

interface ClubDashboardProps {
  user: UserType;
  onNavigate: (page: CurrentPage) => void;
  onLogout: () => void;
}

export function ClubDashboard({ user, onNavigate, onLogout }: ClubDashboardProps) {
  const memberStats = [
    { label: 'Total Members', value: 247, icon: <Users className="h-5 w-5" />, color: 'text-blue-600' },
    { label: 'Active Athletes', value: 182, icon: <Target className="h-5 w-5" />, color: 'text-green-600' },
    { label: 'Upcoming Events', value: 8, icon: <Calendar className="h-5 w-5" />, color: 'text-orange-600' },
    { label: 'Club Rating', value: '4.8/5', icon: <Award className="h-5 w-5" />, color: 'text-purple-600' }
  ];

  const recentActivities = [
    { 
      id: 1, 
      title: 'New member registration - Priya Sharma', 
      time: '2 hours ago',
      type: 'registration'
    },
    { 
      id: 2, 
      title: 'Swimming championship registrations open', 
      time: '5 hours ago',
      type: 'event'
    },
    { 
      id: 3, 
      title: 'Monthly fitness assessment completed', 
      time: '1 day ago',
      type: 'assessment'
    },
    { 
      id: 4, 
      title: 'Cricket team selection trials scheduled', 
      time: '2 days ago',
      type: 'trial'
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      name: 'Inter-Club Swimming Championship',
      date: '2024-02-15',
      participants: 45,
      status: 'registration-open'
    },
    {
      id: 2,
      name: 'Football Skills Development Camp',
      date: '2024-02-20',
      participants: 32,
      status: 'confirmed'
    },
    {
      id: 3,
      name: 'Athletics Meet - Track & Field',
      date: '2024-02-25',
      participants: 67,
      status: 'planning'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'registration-open':
        return 'bg-green-100 text-green-800';
      case 'confirmed':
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
                <AvatarFallback className="bg-orange-100 text-orange-600">
                  {user.organizationName?.substring(0, 2) || 'SC'}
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
              <Badge variant="outline" className="bg-orange-50 text-orange-600 border-orange-200">
                {user.tier} Club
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
          {memberStats.map((stat, index) => (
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
                  onClick={() => onNavigate('players-management')}
                >
                  <Users className="h-5 w-5" />
                  Players Management
                </Button>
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
                  onClick={() => onNavigate('test-creation')}
                >
                  <Target className="h-5 w-5" />
                  Create Tests
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => onNavigate('sports-management')}
                >
                  <BarChart3 className="h-5 w-5" />
                  Management
                </Button>
              </div>
            </Card>

            {/* Upcoming Events */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3>Upcoming Events</h3>
                <Button variant="ghost" size="sm" onClick={() => onNavigate('events')}>
                  <Eye className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">{event.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.date).toLocaleDateString()} • {event.participants} participants
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className={getStatusColor(event.status)}>
                        {event.status.replace('-', ' ')}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Member Performance Overview */}
            <Card className="p-6">
              <h3 className="mb-4">Member Performance Overview</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Overall Fitness Score</span>
                  <span className="text-sm font-medium">78%</span>
                </div>
                <Progress value={78} className="h-2" />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Training Attendance</span>
                  <span className="text-sm font-medium">85%</span>
                </div>
                <Progress value={85} className="h-2" />
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Competition Participation</span>
                  <span className="text-sm font-medium">62%</span>
                </div>
                <Progress value={62} className="h-2" />
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Navigation Menu */}
            <Card className="p-6">
              <h3 className="mb-4">Club Management</h3>
              <div className="space-y-2">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('players-management')}
                >
                  <Users className="h-4 w-4 mr-2" />
                  Players Management
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('sports-management')}
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Sports Management Dashboard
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
                  Fitness Assessment Tests
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('academics')}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Training Programs
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('news')}
                >
                  <Newspaper className="h-4 w-4 mr-2" />
                  Sports News & Updates
                </Button>
              </div>
            </Card>

            {/* Recent Activities */}
            <Card className="p-6">
              <h3 className="mb-4">Recent Activities</h3>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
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

            {/* Achievement Progress */}
            <Card className="p-6">
              <h3 className="mb-4">Club Achievements</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Trophy className="h-8 w-8 text-yellow-500" />
                  <div>
                    <p className="font-medium">Regional Champions</p>
                    <p className="text-sm text-muted-foreground">Swimming Championship 2024</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="font-medium">Excellence Award</p>
                    <p className="text-sm text-muted-foreground">Youth Development Program</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="font-medium">Growth Achievement</p>
                    <p className="text-sm text-muted-foreground">200+ new members this year</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}