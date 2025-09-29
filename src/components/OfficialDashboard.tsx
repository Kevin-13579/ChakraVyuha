import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  CheckCircle, 
  AlertTriangle,
  TrendingUp,
  Users,
  Target,
  Award,
  User,
  LogOut,
  MapPin,
  Calendar,
  BarChart3,
  Settings,
  Newspaper,
  BookOpen,
  Plus,
  XCircle
} from 'lucide-react';
import { User as UserType, CurrentPage } from '../App';

interface OfficialDashboardProps {
  user: UserType;
  onNavigate: (page: CurrentPage) => void;
  onLogout: () => void;
}

export function OfficialDashboard({ user, onNavigate, onLogout }: OfficialDashboardProps) {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('all');

  // Mock data for comprehensive management
  const managementStats = {
    totalAthletes: 15420,
    totalClubs: 847,
    totalAcademics: 312,
    totalEvents: 156,
    pendingApprovals: 47,
    activeOfficials: 89
  };

  const recentActivities = [
    { id: '1', type: 'athlete_registration', message: 'Rahul Sharma registered from Maharashtra', time: '2 hours ago' },
    { id: '2', type: 'event_proposal', message: 'Mumbai Sports Club submitted cricket tournament proposal', time: '4 hours ago' },
    { id: '3', type: 'test_completed', message: '5 new fitness test results submitted', time: '6 hours ago' },
    { id: '4', type: 'club_verification', message: 'Delhi Basketball Club verified', time: '1 day ago' }
  ];

  const pendingApprovals = [
    { id: '1', type: 'event_proposal', title: 'Inter-State Cricket Championship', organizer: 'Mumbai Sports Club', submitted: '2024-09-15' },
    { id: '2', type: 'club_registration', title: 'New Club Application', organizer: 'Pune Athletics Club', submitted: '2024-09-14' },
    { id: '3', type: 'academic_verification', title: 'University Sports Program', organizer: 'Delhi University', submitted: '2024-09-13' }
  ];

  // Mock data for athlete assessments
  const pendingAssessments = [
    {
      id: 'A001',
      name: 'Rahul Sharma',
      age: 19,
      gender: 'Male',
      state: 'Maharashtra',
      district: 'Nashik',
      testType: 'Vertical Jump',
      score: 85,
      timestamp: '2024-12-28T10:30:00Z',
      aiVerified: true,
      flagged: false
    },
    {
      id: 'A002',
      name: 'Priya Patel',
      age: 17,
      gender: 'Female',
      state: 'Gujarat',
      district: 'Ahmedabad',
      testType: 'Shuttle Run',
      score: 78,
      timestamp: '2024-12-28T09:15:00Z',
      aiVerified: true,
      flagged: true
    },
    {
      id: 'A003',
      name: 'Arjun Singh',
      age: 20,
      gender: 'Male',
      state: 'Punjab',
      district: 'Ludhiana',
      testType: 'Sit-ups',
      score: 92,
      timestamp: '2024-12-28T08:45:00Z',
      aiVerified: true,
      flagged: false
    }
  ];

  const approvedAssessments = [
    {
      id: 'A004',
      name: 'Sneha Reddy',
      age: 18,
      gender: 'Female',
      state: 'Telangana',
      district: 'Hyderabad',
      testType: 'Endurance Run',
      score: 88,
      timestamp: '2024-12-27T16:20:00Z',
      aiVerified: true,
      approvedBy: 'Dr. Priya Gupta'
    }
  ];

  const stats = {
    totalApplications: 15420,
    pendingReview: 324,
    approvedToday: 156,
    flaggedCases: 23,
    averageScore: 76.5,
    topPerformers: 89
  };

  const states = [
    'All States',
    'Maharashtra',
    'Gujarat',
    'Punjab',
    'Telangana',
    'Karnataka',
    'Tamil Nadu',
    'Uttar Pradesh',
    'West Bengal',
    'Rajasthan'
  ];

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const handleApprove = (id: string) => {
    console.log('Approving assessment:', id);
  };

  const handleReject = (id: string) => {
    console.log('Rejecting assessment:', id);
  };

  const handleViewDetails = (id: string) => {
    console.log('Viewing details for:', id);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl">ChakraVyuha</h1>
              <Badge variant="outline">SAI Official Portal</Badge>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('players-management')}
              >
                <Users className="h-4 w-4 mr-2" />
                Players
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('event-proposals')}
              >
                <Calendar className="h-4 w-4 mr-2" />
                Event Approvals
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('events')}
              >
                <Calendar className="h-4 w-4 mr-2" />
                Events
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('news')}
              >
                <Newspaper className="h-4 w-4 mr-2" />
                News
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('fitness-tests')}
              >
                <Target className="h-4 w-4 mr-2" />
                Tests
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('profile')}
              >
                <User className="h-4 w-4 mr-2" />
                Profile
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.profileImage} />
              <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <h2>Welcome, {user.name}</h2>
              <p className="text-muted-foreground">Sports Authority of India - Assessment Review Portal</p>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Total Applications</span>
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <div className="text-2xl">{stats.totalApplications.toLocaleString()}</div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Pending Review</span>
                <AlertTriangle className="h-4 w-4 text-orange-600" />
              </div>
              <div className="text-2xl">{stats.pendingReview}</div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Approved Today</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div className="text-2xl">{stats.approvedToday}</div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Flagged Cases</span>
                <AlertTriangle className="h-4 w-4 text-red-600" />
              </div>
              <div className="text-2xl">{stats.flaggedCases}</div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Average Score</span>
                <Target className="h-4 w-4 text-blue-600" />
              </div>
              <div className="text-2xl">{stats.averageScore}</div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Top Performers</span>
                <Award className="h-4 w-4 text-purple-600" />
              </div>
              <div className="text-2xl">{stats.topPerformers}</div>
            </Card>
          </div>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search by name, ID, or district..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                {states.map((state) => (
                  <SelectItem key={state} value={state.toLowerCase().replace(' ', '-')}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </Card>

        {/* Management Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">
              Overview
            </TabsTrigger>
            <TabsTrigger value="approvals">
              Pending Approvals ({pendingApprovals.length})
            </TabsTrigger>
            <TabsTrigger value="athletes">
              Athletes
            </TabsTrigger>
            <TabsTrigger value="organizations">
              Organizations
            </TabsTrigger>
            <TabsTrigger value="assessments">
              Assessments
            </TabsTrigger>
            <TabsTrigger value="analytics">
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <h3 className="mb-4">System Overview</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total Athletes:</span>
                      <span className="font-medium">{managementStats.totalAthletes.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total Clubs:</span>
                      <span className="font-medium">{managementStats.totalClubs}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total Academics:</span>
                      <span className="font-medium">{managementStats.totalAcademics}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Active Events:</span>
                      <span className="font-medium">{managementStats.totalEvents}</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="mb-4">Pending Actions</h3>
                  <div className="space-y-3">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setSelectedTab('approvals')}
                    >
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      {managementStats.pendingApprovals} Approvals Needed
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => onNavigate('event-proposals')}
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Review Event Proposals
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setSelectedTab('assessments')}
                    >
                      <Target className="h-4 w-4 mr-2" />
                      Review Assessments
                    </Button>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Official
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => onNavigate('events')}>
                      <Calendar className="h-4 w-4 mr-2" />
                      Create Event
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => onNavigate('news')}>
                      <Newspaper className="h-4 w-4 mr-2" />
                      Publish News
                    </Button>
                  </div>
                </Card>
              </div>

              {/* Recent Activities */}
              <Card className="p-6">
                <h3 className="mb-4">Recent Activities</h3>
                <div className="space-y-3">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">{activity.message}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="approvals">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3>Pending Approvals</h3>
                <Badge variant="outline">{pendingApprovals.length} items</Badge>
              </div>
              {pendingApprovals.map((approval) => (
                <Card key={approval.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="mb-2">{approval.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Submitted by: {approval.organizer}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Submitted: {new Date(approval.submitted).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        Review
                      </Button>
                      <Button size="sm">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button size="sm" variant="destructive">
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="athletes">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3>Athlete Management</h3>
                <Button onClick={() => onNavigate('players-management')}>
                  <Users className="h-4 w-4 mr-2" />
                  View All Athletes
                </Button>
              </div>
              <Card className="p-6">
                <p className="text-muted-foreground mb-4">
                  Manage all registered athletes, their profiles, assessments, and progress tracking.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{managementStats.totalAthletes.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Total Athletes</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">89%</div>
                    <div className="text-sm text-muted-foreground">Verified Profiles</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">1,247</div>
                    <div className="text-sm text-muted-foreground">This Month</div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="organizations">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3>Organization Management</h3>
                <div className="flex space-x-2">
                  <Button variant="outline">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Academics ({managementStats.totalAcademics})
                  </Button>
                  <Button variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Clubs ({managementStats.totalClubs})
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h4 className="mb-4">Sports Clubs</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Total Clubs:</span>
                      <span className="font-medium">{managementStats.totalClubs}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Verified:</span>
                      <span className="font-medium text-green-600">782</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Pending Verification:</span>
                      <span className="font-medium text-orange-600">65</span>
                    </div>
                  </div>
                </Card>
                <Card className="p-6">
                  <h4 className="mb-4">Academic Institutions</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Total Institutions:</span>
                      <span className="font-medium">{managementStats.totalAcademics}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Universities:</span>
                      <span className="font-medium">89</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Schools/Colleges:</span>
                      <span className="font-medium">223</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="assessments">
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Athlete</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Test Type</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>AI Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingAssessments.map((assessment) => (
                    <TableRow key={assessment.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {assessment.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="text-sm">{assessment.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {assessment.age}Y, {assessment.gender}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm">
                          <MapPin className="h-3 w-3 mr-1" />
                          {assessment.district}, {assessment.state}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{assessment.testType}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className={`${getScoreColor(assessment.score)}`}>
                          {assessment.score}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3 mr-1" />
                          {formatDate(assessment.timestamp)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm">Verified</span>
                          {assessment.flagged && (
                            <AlertTriangle className="h-4 w-4 text-orange-600" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewDetails(assessment.id)}
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleApprove(assessment.id)}
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleReject(assessment.id)}
                          >
                            Reject
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="approved">
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Athlete</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Test Type</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Approved By</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {approvedAssessments.map((assessment) => (
                    <TableRow key={assessment.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {assessment.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="text-sm">{assessment.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {assessment.age}Y, {assessment.gender}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm">
                          <MapPin className="h-3 w-3 mr-1" />
                          {assessment.district}, {assessment.state}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{assessment.testType}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className={`${getScoreColor(assessment.score)}`}>
                          {assessment.score}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm">{assessment.approvedBy}</TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3 mr-1" />
                          {formatDate(assessment.timestamp)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewDetails(assessment.id)}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="flagged">
            <Card className="p-6">
              <div className="text-center text-muted-foreground">
                <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
                <p>Flagged assessments require manual review</p>
                <p className="text-sm">AI has detected potential issues with these submissions</p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h4 className="mb-4">Regional Performance</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Maharashtra</span>
                    <span className="text-sm">Avg: 78.5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Gujarat</span>
                    <span className="text-sm">Avg: 76.2</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Punjab</span>
                    <span className="text-sm">Avg: 79.1</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h4 className="mb-4">Test Type Distribution</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Vertical Jump</span>
                    <span className="text-sm">28%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Shuttle Run</span>
                    <span className="text-sm">24%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Sit-ups</span>
                    <span className="text-sm">32%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Endurance Run</span>
                    <span className="text-sm">16%</span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}