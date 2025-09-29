import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Play, 
  Trophy, 
  Target, 
  Activity, 
  Medal, 
  TrendingUp,
  User,
  LogOut,
  Clock,
  Zap,
  Calendar,
  BookOpen,
  Newspaper,
  Star,
  Crown,
  Flame,
  Shield,
  Gem
} from 'lucide-react';
import { User as UserType, CurrentPage } from '../App';

interface AthleteDashboardProps {
  user: UserType;
  onStartTest: (testType: string) => void;
  onNavigate: (page: CurrentPage) => void;
  onLogout: () => void;
}

export function AthleteDashboard({ user, onStartTest, onNavigate, onLogout }: AthleteDashboardProps) {
  const tests = [
    {
      id: 'test-1',
      name: 'Height Measurement',
      icon: <Target className="h-6 w-6" />,
      description: 'Basic anthropometric assessment',
      duration: '1 min',
      difficulty: 'Easy',
      status: 'completed'
    },
    {
      id: 'test-4',
      name: 'Vertical Jump',
      icon: <Zap className="h-6 w-6" />,
      description: 'Lower body explosive strength',
      duration: '2 min',
      difficulty: 'Medium',
      status: 'available'
    },
    {
      id: 'test-8',
      name: 'Shuttle Run (4x10m)',
      icon: <Activity className="h-6 w-6" />,
      description: 'Agility assessment',
      duration: '3 min',
      difficulty: 'Hard',
      status: 'available'
    },
    {
      id: 'test-10',
      name: 'Endurance Run',
      icon: <TrendingUp className="h-6 w-6" />,
      description: 'Cardiovascular fitness',
      duration: '5 min',
      difficulty: 'Hard',
      status: 'available'
    }
  ];

  const achievements = [
    { name: 'First Assessment', icon: '🎯', unlocked: true, xp: 100, tier: 'Bronze' },
    { name: 'Speed Demon', icon: '⚡', unlocked: true, xp: 150, tier: 'Silver' },
    { name: 'Core Crusher', icon: '💪', unlocked: true, xp: 150, tier: 'Silver' },
    { name: 'Form Master', icon: '✨', unlocked: true, xp: 200, tier: 'Gold' },
    { name: 'Endurance King', icon: '👑', unlocked: false, xp: 250, tier: 'Platinum' },
    { name: 'Top Performer', icon: '🏆', unlocked: false, xp: 300, tier: 'Diamond' },
    { name: 'Consistency Champion', icon: '🔥', unlocked: false, xp: 200, tier: 'Gold' },
    { name: 'Rising Star', icon: '🌟', unlocked: true, xp: 125, tier: 'Silver' },
    { name: 'Technique Expert', icon: '🎨', unlocked: false, xp: 175, tier: 'Gold' }
  ];

  const stats = {
    testsCompleted: 4,
    totalTests: 10,
    overallScore: 78,
    rank: 245,
    totalAthletes: 15420
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl">ChakraVyuha</h1>
              <Badge variant="outline">Athlete Portal</Badge>
            </div>
            
            <div className="flex items-center space-x-2">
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
                onClick={() => onNavigate('academics')}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Academics
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('leaderboard')}
              >
                <Trophy className="h-4 w-4 mr-2" />
                Leaderboard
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
            <div className="relative">
              <Avatar className="h-16 w-16">
                <AvatarImage src={user.profileImage} />
                <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="absolute -top-2 -right-2 flex items-center space-x-1">
                {user.tier === 'Diamond' && <Gem className="h-6 w-6 text-blue-400" />}
                {user.tier === 'Platinum' && <Crown className="h-6 w-6 text-purple-400" />}
                {user.tier === 'Gold' && <Crown className="h-6 w-6 text-yellow-400" />}
                {user.tier === 'Silver' && <Shield className="h-6 w-6 text-gray-400" />}
                {user.tier === 'Bronze' && <Star className="h-6 w-6 text-orange-400" />}
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <h2>Welcome back, {user.name}!</h2>
                <Badge variant="outline" className="text-xs">
                  Level {user.level} {user.tier}
                </Badge>
              </div>
              <p className="text-muted-foreground mb-2">{user.district}, {user.state}</p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-sm">
                  <Flame className="h-4 w-4 text-orange-500 mr-1" />
                  <span>{user.xp} XP</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Next level: {1000 - (user.xp! % 1000)} XP
                </div>
              </div>
              <Progress value={(user.xp! % 1000) / 10} className="mt-2 w-48" />
            </div>
          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Tests Completed</span>
                <Trophy className="h-4 w-4 text-blue-600" />
              </div>
              <div className="text-2xl">{stats.testsCompleted}/{stats.totalTests}</div>
              <Progress value={(stats.testsCompleted / stats.totalTests) * 100} className="mt-2" />
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Overall Score</span>
                <Target className="h-4 w-4 text-green-600" />
              </div>
              <div className="text-2xl">{stats.overallScore}/100</div>
              <div className="text-sm text-muted-foreground mt-1">Above Average</div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">National Rank</span>
                <Medal className="h-4 w-4 text-orange-600" />
              </div>
              <div className="text-2xl">#{stats.rank}</div>
              <div className="text-sm text-muted-foreground mt-1">Top 2%</div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Achievements</span>
                <Trophy className="h-4 w-4 text-purple-600" />
              </div>
              <div className="text-2xl">{achievements.filter(a => a.unlocked).length}/6</div>
              <div className="text-sm text-muted-foreground mt-1">Badges Earned</div>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Assessment Tests */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h3>Assessment Tests</h3>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onNavigate('fitness-tests')}
              >
                <Target className="h-4 w-4 mr-2" />
                View All 10 SAI Tests
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tests.map((test) => (
                <Card key={test.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-blue-600">
                      {test.icon}
                    </div>
                    <Badge 
                      variant={test.status === 'completed' ? 'secondary' : 'outline'}
                      className={test.status === 'completed' ? 'bg-green-100 text-green-800' : ''}
                    >
                      {test.status === 'completed' ? 'Completed' : 'Available'}
                    </Badge>
                  </div>
                  
                  <h4 className="mb-2">{test.name}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{test.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {test.duration}
                    </div>
                    <Badge variant="outline" size="sm">
                      {test.difficulty}
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={() => onStartTest(test.id)}
                    className="w-full"
                    variant={test.status === 'completed' ? 'outline' : 'default'}
                  >
                    <Play className="h-4 w-4 mr-2" />
                    {test.status === 'completed' ? 'Retake Test' : 'Start Test'}
                  </Button>
                </Card>
              ))}
            </div>
          </div>

          {/* Achievements & Recent Activity */}
          <div className="space-y-8">
            {/* Achievements & Level System */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4>Achievements & Badges</h4>
                <Badge variant="outline" className="text-xs">
                  {achievements.filter(a => a.unlocked).length}/{achievements.length}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index}
                    className={`text-center p-2 rounded-lg transition-all border ${
                      achievement.unlocked 
                        ? achievement.tier === 'Diamond' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                          achievement.tier === 'Platinum' ? 'bg-purple-50 text-purple-600 border-purple-200' :
                          achievement.tier === 'Gold' ? 'bg-yellow-50 text-yellow-600 border-yellow-200' :
                          achievement.tier === 'Silver' ? 'bg-gray-50 text-gray-600 border-gray-200' :
                          'bg-orange-50 text-orange-600 border-orange-200'
                        : 'bg-gray-50 text-gray-400 border-gray-100'
                    }`}
                  >
                    <div className="text-lg mb-1">{achievement.icon}</div>
                    <div className="text-xs mb-1">{achievement.name}</div>
                    {achievement.unlocked && (
                      <div className="text-xs text-green-600">+{achievement.xp} XP</div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">Level Progress</span>
                  <span className="text-sm">Level {user.level}</span>
                </div>
                <Progress value={(user.xp! % 1000) / 10} className="mb-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{user.xp! % 1000} / 1000 XP</span>
                  <span>{1000 - (user.xp! % 1000)} to next level</span>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6">
              <h4 className="mb-4">Quick Stats</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Best Jump Height</span>
                  <span className="text-sm">65 cm</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Fastest Shuttle Run</span>
                  <span className="text-sm">12.3 sec</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Max Sit-ups</span>
                  <span className="text-sm">45 reps</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Best Endurance</span>
                  <span className="text-sm">-</span>
                </div>
              </div>
            </Card>

            {/* Next Goal */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-green-50">
              <h4 className="mb-2">Next Goal</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Complete the Endurance Run test to unlock the "Endurance King" achievement!
              </p>
              <Button size="sm" onClick={() => onStartTest('endurance-run')}>
                Start Now
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}