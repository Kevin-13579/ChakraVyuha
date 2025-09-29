import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, 
  Edit, 
  Save, 
  Camera, 
  MapPin, 
  Calendar,
  Trophy,
  Target,
  TrendingUp,
  Award,
  Download,
  Share2
} from 'lucide-react';
import { User as UserType } from '../App';

interface ProfileProps {
  user: UserType;
  onBack: () => void;
}

export function Profile({ user, onBack }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    age: user.age || 19,
    gender: user.gender || 'male',
    state: user.state || 'Maharashtra',
    district: user.district || 'Nashik',
    phone: '+91 9876543210',
    email: 'rahul.sharma@email.com',
    weight: '68',
    height: '175',
    sports: ['Football', 'Cricket'],
    goals: 'Qualify for state-level competitions'
  });

  const achievements = [
    { 
      name: 'First Assessment', 
      icon: '🎯', 
      description: 'Completed your first fitness test',
      date: '2024-12-25',
      points: 100
    },
    { 
      name: 'Speed Demon', 
      icon: '⚡', 
      description: 'Achieved excellent speed in shuttle run',
      date: '2024-12-26',
      points: 150
    },
    { 
      name: 'Core Crusher', 
      icon: '💪', 
      description: 'Outstanding performance in sit-ups test',
      date: '2024-12-27',
      points: 125
    },
    { 
      name: 'Form Master', 
      icon: '✨', 
      description: 'Perfect technique in vertical jump',
      date: '2024-12-28',
      points: 200
    }
  ];

  const testHistory = [
    {
      testType: 'Vertical Jump',
      score: 85,
      date: '2024-12-28',
      percentile: 78,
      improvement: '+5%'
    },
    {
      testType: 'Sit-ups',
      score: 82,
      date: '2024-12-27',
      percentile: 75,
      improvement: '+8%'
    },
    {
      testType: 'Shuttle Run',
      score: 75,
      date: '2024-12-26',
      percentile: 65,
      improvement: '+3%'
    }
  ];

  const stats = {
    totalTests: 3,
    averageScore: 80.7,
    bestPerformance: 85,
    totalPoints: 575,
    rank: 245,
    percentile: 82
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save the data to a backend
    console.log('Saving profile data:', formData);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data to original values
    setFormData({
      name: user.name,
      age: user.age || 19,
      gender: user.gender || 'male',
      state: user.state || 'Maharashtra',
      district: user.district || 'Nashik',
      phone: '+91 9876543210',
      email: 'rahul.sharma@email.com',
      weight: '68',
      height: '175',
      sports: ['Football', 'Cricket'],
      goals: 'Qualify for state-level competitions'
    });
  };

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
              <h1>Profile</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share Profile
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Overview */}
          <div className="lg:col-span-1">
            <Card className="p-6 mb-6">
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <Avatar className="h-24 w-24 mx-auto mb-4">
                    <AvatarImage src={user.profileImage} />
                    <AvatarFallback className="text-2xl">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="absolute bottom-0 right-0 rounded-full h-8 w-8 p-0"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                
                <h2 className="mb-2">{user.name}</h2>
                <div className="flex items-center justify-center text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{user.district}, {user.state}</span>
                </div>
                
                <div className="flex justify-center space-x-4 text-sm">
                  <div className="text-center">
                    <div className="text-lg">{user.age}</div>
                    <div className="text-muted-foreground">Age</div>
                  </div>
                  <Separator orientation="vertical" className="h-8" />
                  <div className="text-center">
                    <div className="text-lg capitalize">{user.gender}</div>
                    <div className="text-muted-foreground">Gender</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Overall Score</span>
                  <span className="text-lg">{stats.averageScore}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">National Rank</span>
                  <span className="text-lg">#{stats.rank}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Percentile</span>
                  <Badge variant="outline">{stats.percentile}th</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Points</span>
                  <span className="text-lg">{stats.totalPoints}</span>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6">
              <h3 className="mb-4">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <Trophy className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg">{stats.totalTests}</div>
                  <div className="text-xs text-muted-foreground">Tests Completed</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <Target className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <div className="text-lg">{stats.bestPerformance}</div>
                  <div className="text-xs text-muted-foreground">Best Score</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <Award className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                  <div className="text-lg">{achievements.length}</div>
                  <div className="text-xs text-muted-foreground">Achievements</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <div className="text-lg">+12%</div>
                  <div className="text-xs text-muted-foreground">Avg Improvement</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="personal">Personal Info</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
                <TabsTrigger value="history">Test History</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="personal">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3>Personal Information</h3>
                    {!isEditing ? (
                      <Button onClick={() => setIsEditing(true)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    ) : (
                      <div className="space-x-2">
                        <Button onClick={handleSave}>
                          <Save className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                        <Button variant="outline" onClick={handleCancel}>
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="age">Age</Label>
                      <Input
                        id="age"
                        type="number"
                        value={formData.age}
                        onChange={(e) => setFormData({...formData, age: parseInt(e.target.value)})}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender</Label>
                      <Select
                        value={formData.gender}
                        onValueChange={(value) => setFormData({...formData, gender: value})}
                        disabled={!isEditing}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Select
                        value={formData.state}
                        onValueChange={(value) => setFormData({...formData, state: value})}
                        disabled={!isEditing}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                          <SelectItem value="Gujarat">Gujarat</SelectItem>
                          <SelectItem value="Punjab">Punjab</SelectItem>
                          <SelectItem value="Karnataka">Karnataka</SelectItem>
                          <SelectItem value="Telangana">Telangana</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="district">District</Label>
                      <Input
                        id="district"
                        value={formData.district}
                        onChange={(e) => setFormData({...formData, district: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="height">Height (cm)</Label>
                      <Input
                        id="height"
                        value={formData.height}
                        onChange={(e) => setFormData({...formData, height: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="weight">Weight (kg)</Label>
                      <Input
                        id="weight"
                        value={formData.weight}
                        onChange={(e) => setFormData({...formData, weight: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="goals">Goals & Aspirations</Label>
                      <Input
                        id="goals"
                        value={formData.goals}
                        onChange={(e) => setFormData({...formData, goals: e.target.value})}
                        disabled={!isEditing}
                        placeholder="What are your athletic goals?"
                      />
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="achievements">
                <Card className="p-6">
                  <h3 className="mb-6">Achievements & Badges</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border">
                        <div className="text-3xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className="mb-1">{achievement.name}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-xs text-muted-foreground">
                              <Calendar className="h-3 w-3 mr-1" />
                              {new Date(achievement.date).toLocaleDateString()}
                            </div>
                            <Badge variant="outline">+{achievement.points} XP</Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="history">
                <Card className="p-6">
                  <h3 className="mb-6">Test History</h3>
                  <div className="space-y-4">
                    {testHistory.map((test, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg border">
                        <div>
                          <h4 className="mb-1">{test.testType}</h4>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="h-3 w-3 mr-1" />
                            {new Date(test.date).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <div className="text-lg">{test.score}</div>
                            <div className="text-xs text-muted-foreground">Score</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg">{test.percentile}%</div>
                            <div className="text-xs text-muted-foreground">Percentile</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg text-green-600">{test.improvement}</div>
                            <div className="text-xs text-muted-foreground">Improvement</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="settings">
                <Card className="p-6">
                  <h3 className="mb-6">Account Settings</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="mb-4">Privacy Settings</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm">Show profile in leaderboards</span>
                          <Button variant="outline" size="sm">Enabled</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm">Allow performance data sharing</span>
                          <Button variant="outline" size="sm">Enabled</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm">Email notifications</span>
                          <Button variant="outline" size="sm">Enabled</Button>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="mb-4">Data Management</h4>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="h-4 w-4 mr-2" />
                          Download My Data
                        </Button>
                        <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}