import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import { 
  ArrowLeft, 
  Search, 
  Bell, 
  Plus, 
  Users, 
  Trophy, 
  Target, 
  TrendingUp,
  Calendar,
  MapPin,
  Filter,
  Download,
  Eye,
  MoreHorizontal,
  CheckCircle,
  AlertTriangle,
  Clock,
  BarChart3,
  PieChart,
  LineChart,
  Activity,
  Star,
  Zap,
  Award,
  BookOpen,
  Settings,
  UserPlus
} from 'lucide-react';
import { User as UserType, CurrentPage } from '../App';

interface SportsManagementProps {
  user: UserType;
  onBack: () => void;
  onNavigate: (page: CurrentPage) => void;
}

export function SportsManagement({ user, onBack, onNavigate }: SportsManagementProps) {
  const [selectedDateRange, setSelectedDateRange] = useState('30d');
  const [selectedProject, setSelectedProject] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState('all');

  // Main Metrics Overview
  const metrics = {
    totalUsers: 125420,
    newSignups: 1243,
    ongoingProjects: 28,
    skillMatches: 892,
    revenue: 2540000,
    completionRate: 87.5
  };

  // Recent Activity Feed
  const recentActivity = [
    {
      id: 1,
      type: 'user_signup',
      user: 'Priya Sharma',
      action: 'registered for Athletics program',
      timestamp: '2 minutes ago',
      avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=priya'
    },
    {
      id: 2,
      type: 'skill_match',
      user: 'Rahul Kumar',
      action: 'matched with Football coaching project',
      timestamp: '5 minutes ago',
      avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=rahul'
    },
    {
      id: 3,
      type: 'project_update',
      user: 'Maharashtra Academy',
      action: 'updated Swimming program requirements',
      timestamp: '15 minutes ago',
      avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=academy'
    },
    {
      id: 4,
      type: 'assessment_complete',
      user: 'Sneha Reddy',
      action: 'completed fitness assessment with score 92',
      timestamp: '20 minutes ago',
      avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=sneha'
    }
  ];

  // Skill Match Insights Data
  const skillData = [
    { skill: 'Athletics Coaching', demand: 45, available: 32, match: 71 },
    { skill: 'Football Training', demand: 38, available: 41, match: 93 },
    { skill: 'Swimming Instruction', demand: 29, available: 18, match: 62 },
    { skill: 'Fitness Assessment', demand: 52, available: 55, match: 96 },
    { skill: 'Sports Psychology', demand: 15, available: 8, match: 53 }
  ];

  // User Statistics
  const userStats = {
    totalActive: 98743,
    verifiedProfiles: 87234,
    topSkills: ['Athletics', 'Football', 'Swimming', 'Cricket', 'Badminton'],
    completionRate: 87.5,
    avgRating: 4.6
  };

  // Projects Overview
  const projects = [
    {
      id: 'proj_001',
      name: 'National Youth Athletics Program',
      status: 'Active',
      owner: 'Athletics Federation of India',
      deadline: '2025-03-15',
      progress: 75,
      participants: 1250,
      budget: '₹45,00,000'
    },
    {
      id: 'proj_002',
      name: 'Rural Football Development',
      status: 'Active',
      owner: 'All India Football Federation',
      deadline: '2025-02-28',
      progress: 60,
      participants: 850,
      budget: '₹32,00,000'
    },
    {
      id: 'proj_003',
      name: 'Swimming Excellence Initiative',
      status: 'Planning',
      owner: 'Swimming Federation of India',
      deadline: '2025-04-10',
      progress: 25,
      participants: 0,
      budget: '₹28,00,000'
    }
  ];

  // Notifications
  const notifications = [
    {
      id: 1,
      type: 'alert',
      title: 'High Demand for Athletics Coaches',
      message: 'Demand exceeds supply by 40%. Consider recruitment drive.',
      priority: 'high',
      timestamp: '1 hour ago'
    },
    {
      id: 2,
      type: 'approval',
      title: '15 New Applications Pending',
      message: 'Coach certifications require approval',
      priority: 'medium',
      timestamp: '2 hours ago'
    },
    {
      id: 3,
      type: 'update',
      title: 'Monthly Report Ready',
      message: 'December performance report is available',
      priority: 'low',
      timestamp: '4 hours ago'
    }
  ];

  // Performance Charts Data
  const performanceData = {
    signups: [120, 135, 158, 142, 189, 167, 143],
    skillMatches: [45, 52, 38, 61, 47, 55, 48],
    completions: [78, 85, 82, 89, 91, 87, 84]
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_signup':
        return <UserPlus className="h-4 w-4 text-green-600" />;
      case 'skill_match':
        return <Target className="h-4 w-4 text-blue-600" />;
      case 'project_update':
        return <BookOpen className="h-4 w-4 text-orange-600" />;
      case 'assessment_complete':
        return <CheckCircle className="h-4 w-4 text-purple-600" />;
      default:
        return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Planning':
        return 'bg-blue-100 text-blue-800';
      case 'Completed':
        return 'bg-gray-100 text-gray-800';
      case 'On Hold':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header / Navigation Bar */}
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <h1>Sports Management Dashboard</h1>
              <Badge variant="outline">SAI Command Center</Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search athletes, projects..."
                  className="pl-10 w-64"
                />
              </div>
              
              {/* Notifications */}
              <Button variant="outline" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>
              
              {/* Profile Dropdown */}
              <div className="flex items-center space-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.profileImage} />
                  <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <span className="text-sm">{user.name}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Main Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Users</span>
              <Users className="h-4 w-4 text-blue-600" />
            </div>
            <div className="text-2xl mb-1">{metrics.totalUsers.toLocaleString()}</div>
            <div className="text-sm text-green-600">↗ +12.5%</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">New Signups</span>
              <UserPlus className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-2xl mb-1">{metrics.newSignups.toLocaleString()}</div>
            <div className="text-sm text-green-600">↗ +8.3%</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Ongoing Projects</span>
              <BookOpen className="h-4 w-4 text-orange-600" />
            </div>
            <div className="text-2xl mb-1">{metrics.ongoingProjects}</div>
            <div className="text-sm text-blue-600">→ Stable</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Skill Matches</span>
              <Target className="h-4 w-4 text-purple-600" />
            </div>
            <div className="text-2xl mb-1">{metrics.skillMatches}</div>
            <div className="text-sm text-green-600">↗ +15.7%</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Revenue</span>
              <Trophy className="h-4 w-4 text-yellow-600" />
            </div>
            <div className="text-2xl mb-1">₹{(metrics.revenue / 100000).toFixed(1)}L</div>
            <div className="text-sm text-green-600">↗ +22.1%</div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Completion Rate</span>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-2xl mb-1">{metrics.completionRate}%</div>
            <div className="text-sm text-green-600">↗ +3.2%</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Activity Feed / Recent Actions */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3>Recent Activity</h3>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </div>
              
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={activity.avatar} />
                      <AvatarFallback>{activity.user[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="">{activity.user}</span>{' '}
                        <span className="text-muted-foreground">{activity.action}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                    </div>
                    {getActivityIcon(activity.type)}
                  </div>
                ))}
              </div>
            </Card>

            {/* Skill Match Insights */}
            <Card className="p-6">
              <h3 className="mb-6">Skill Match Insights</h3>
              <div className="space-y-4">
                {skillData.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{skill.skill}</span>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>Demand: {skill.demand}</span>
                        <span>Available: {skill.available}</span>
                        <span className={`px-2 py-1 rounded ${
                          skill.match >= 80 ? 'bg-green-100 text-green-800' :
                          skill.match >= 60 ? 'bg-orange-100 text-orange-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {skill.match}% match
                        </span>
                      </div>
                    </div>
                    <Progress value={skill.match} className="h-2" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Projects Overview */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3>Active Projects</h3>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Project
                </Button>
              </div>
              
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="mb-1">{project.name}</h4>
                        <p className="text-sm text-muted-foreground">{project.owner}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(project.status)}>
                          {project.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div className="text-center">
                        <div className="text-sm">{project.progress}%</div>
                        <div className="text-xs text-muted-foreground">Progress</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm">{project.participants}</div>
                        <div className="text-xs text-muted-foreground">Participants</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm">{project.budget}</div>
                        <div className="text-xs text-muted-foreground">Budget</div>
                      </div>
                    </div>
                    
                    <Progress value={project.progress} className="mb-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Deadline: {new Date(project.deadline).toLocaleDateString()}</span>
                      <span>{100 - project.progress}% remaining</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Filters / Segmentation Panel */}
            <Card className="p-6">
              <h3 className="mb-4">Filters & Segmentation</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm mb-2 block">Date Range</label>
                  <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7d">Last 7 days</SelectItem>
                      <SelectItem value="30d">Last 30 days</SelectItem>
                      <SelectItem value="90d">Last 90 days</SelectItem>
                      <SelectItem value="1y">Last year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm mb-2 block">Project Type</label>
                  <Select value={selectedProject} onValueChange={setSelectedProject}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Projects</SelectItem>
                      <SelectItem value="training">Training Programs</SelectItem>
                      <SelectItem value="competition">Competitions</SelectItem>
                      <SelectItem value="development">Development</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm mb-2 block">Skill Category</label>
                  <Select value={selectedSkill} onValueChange={setSelectedSkill}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Skills</SelectItem>
                      <SelectItem value="athletics">Athletics</SelectItem>
                      <SelectItem value="football">Football</SelectItem>
                      <SelectItem value="swimming">Swimming</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button variant="outline" className="w-full">
                  <Filter className="h-4 w-4 mr-2" />
                  Apply Filters
                </Button>
              </div>
            </Card>

            {/* User / Talent Statistics */}
            <Card className="p-6">
              <h3 className="mb-4">Talent Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Active Users</span>
                  <span className="text-sm">{userStats.totalActive.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Verified Profiles</span>
                  <span className="text-sm">{userStats.verifiedProfiles.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Completion Rate</span>
                  <span className="text-sm">{userStats.completionRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Avg Rating</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span className="text-sm">{userStats.avgRating}</span>
                  </div>
                </div>
                
                <div className="pt-2">
                  <span className="text-sm mb-2 block">Top Skills</span>
                  <div className="space-y-1">
                    {userStats.topSkills.map((skill, index) => (
                      <div key={skill} className="flex items-center justify-between text-xs">
                        <span>{skill}</span>
                        <span className="text-muted-foreground">#{index + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Notifications Widget */}
            <Card className="p-6">
              <h3 className="mb-4">Notifications</h3>
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`p-3 rounded-lg border ${getPriorityColor(notification.priority)}`}>
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="text-sm">{notification.title}</h4>
                      <div className="flex items-center">
                        {notification.type === 'alert' && <AlertTriangle className="h-3 w-3" />}
                        {notification.type === 'approval' && <Clock className="h-3 w-3" />}
                        {notification.type === 'update' && <CheckCircle className="h-3 w-3" />}
                      </div>
                    </div>
                    <p className="text-xs mb-2">{notification.message}</p>
                    <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions Buttons */}
            <Card className="p-6">
              <h3 className="mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button className="w-full justify-start">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Project
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Invite Talent
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Target className="h-4 w-4 mr-2" />
                  Create Skill Test
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  System Settings
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Performance Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Weekly Signups</h3>
              <LineChart className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl mb-2">1,247</div>
            <div className="text-sm text-green-600 mb-4">↗ +12.5% from last week</div>
            <div className="h-24 bg-gradient-to-r from-blue-50 to-blue-100 rounded flex items-end justify-between px-2 py-2">
              {performanceData.signups.map((value, index) => (
                <div 
                  key={index}
                  className="bg-blue-500 rounded-sm w-6"
                  style={{ height: `${(value / Math.max(...performanceData.signups)) * 100}%` }}
                ></div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Skill Matches</h3>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl mb-2">892</div>
            <div className="text-sm text-green-600 mb-4">↗ +8.3% from last week</div>
            <div className="h-24 bg-gradient-to-r from-green-50 to-green-100 rounded flex items-end justify-between px-2 py-2">
              {performanceData.skillMatches.map((value, index) => (
                <div 
                  key={index}
                  className="bg-green-500 rounded-sm w-6"
                  style={{ height: `${(value / Math.max(...performanceData.skillMatches)) * 100}%` }}
                ></div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Project Completions</h3>
              <PieChart className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl mb-2">87.5%</div>
            <div className="text-sm text-green-600 mb-4">↗ +3.2% completion rate</div>
            <div className="h-24 bg-gradient-to-r from-purple-50 to-purple-100 rounded flex items-end justify-between px-2 py-2">
              {performanceData.completions.map((value, index) => (
                <div 
                  key={index}
                  className="bg-purple-500 rounded-sm w-6"
                  style={{ height: `${(value / Math.max(...performanceData.completions)) * 100}%` }}
                ></div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}