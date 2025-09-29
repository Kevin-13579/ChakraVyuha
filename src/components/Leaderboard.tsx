import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Trophy, 
  Medal, 
  Award, 
  ArrowLeft, 
  TrendingUp,
  MapPin,
  Target,
  Crown,
  Zap,
  Activity
} from 'lucide-react';
import { User as UserType } from '../App';

interface LeaderboardProps {
  user: UserType;
  onBack: () => void;
}

export function Leaderboard({ user, onBack }: LeaderboardProps) {
  const [selectedCategory, setSelectedCategory] = useState('overall');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedAge, setSelectedAge] = useState('all');

  const leaderboardData = {
    overall: [
      {
        rank: 1,
        name: 'Arjun Singh',
        age: 20,
        state: 'Punjab',
        district: 'Ludhiana',
        overallScore: 94,
        testsCompleted: 6,
        badges: ['Champion', 'Speed Master', 'Endurance King'],
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=arjun'
      },
      {
        rank: 2,
        name: 'Priya Sharma',
        age: 18,
        state: 'Maharashtra',
        district: 'Mumbai',
        overallScore: 92,
        testsCompleted: 6,
        badges: ['Form Master', 'Consistency Queen', 'Power Player'],
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=priya'
      },
      {
        rank: 3,
        name: 'Vikram Kumar',
        age: 19,
        state: 'Karnataka',
        district: 'Bangalore',
        overallScore: 90,
        testsCompleted: 5,
        badges: ['Agility Ace', 'Core Crusher'],
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=vikram'
      },
      {
        rank: 4,
        name: 'Sneha Reddy',
        age: 17,
        state: 'Telangana',
        district: 'Hyderabad',
        overallScore: 89,
        testsCompleted: 6,
        badges: ['Rising Star', 'Technique Expert'],
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=sneha'
      },
      {
        rank: 5,
        name: 'Amit Patel',
        age: 20,
        state: 'Gujarat',
        district: 'Ahmedabad',
        overallScore: 87,
        testsCompleted: 5,
        badges: ['Strength Beast', 'Dedication Star'],
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=amit'
      }
    ],
    'vertical-jump': [
      {
        rank: 1,
        name: 'Rajesh Kumar',
        age: 19,
        state: 'Punjab',
        district: 'Amritsar',
        score: 78,
        metric: '78 cm',
        improvement: '+5 cm',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=rajesh'
      },
      {
        rank: 2,
        name: 'Anita Singh',
        age: 18,
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        score: 75,
        metric: '68 cm',
        improvement: '+3 cm',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=anita'
      }
    ],
    'shuttle-run': [
      {
        rank: 1,
        name: 'Kiran Bhatt',
        age: 20,
        state: 'Maharashtra',
        district: 'Pune',
        score: 95,
        metric: '9.8 sec',
        improvement: '-0.5 sec',
        avatar: 'https://api.dicebear.com/7.x/avatars/svg?seed=kiran'
      }
    ]
  };

  // Find current user's position
  const currentUserRank = leaderboardData.overall.findIndex(p => p.name === user.name) + 1;
  const currentUserData = currentUserRank > 0 ? leaderboardData.overall[currentUserRank - 1] : null;

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs">{rank}</div>;
    }
  };

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200';
      case 2:
        return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200';
      case 3:
        return 'bg-gradient-to-r from-amber-50 to-amber-100 border-amber-200';
      default:
        return 'bg-white border-gray-100';
    }
  };

  const getBadgeIcon = (badge: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      'Champion': <Crown className="h-3 w-3" />,
      'Speed Master': <Zap className="h-3 w-3" />,
      'Endurance King': <TrendingUp className="h-3 w-3" />,
      'Form Master': <Target className="h-3 w-3" />,
      'Consistency Queen': <Activity className="h-3 w-3" />,
      'Power Player': <Award className="h-3 w-3" />,
      'Agility Ace': <Zap className="h-3 w-3" />,
      'Core Crusher': <Activity className="h-3 w-3" />,
      'Rising Star': <Trophy className="h-3 w-3" />,
      'Technique Expert': <Target className="h-3 w-3" />,
      'Strength Beast': <Award className="h-3 w-3" />,
      'Dedication Star': <Trophy className="h-3 w-3" />
    };
    return iconMap[badge] || <Award className="h-3 w-3" />;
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
              <h1>Leaderboard</h1>
            </div>
            <Badge variant="outline">National Rankings</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Current User Position */}
        {currentUserData && (
          <Card className={`p-6 mb-8 ${getRankBg(currentUserRank)}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  {getRankIcon(currentUserRank)}
                  <span className="text-lg">Your Rank: #{currentUserRank}</span>
                </div>
                <Avatar className="h-12 w-12">
                  <AvatarImage src={user.profileImage} />
                  <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <h3>{user.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {user.district}, {user.state}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl mb-1">85</div>
                <div className="text-sm text-muted-foreground">Overall Score</div>
              </div>
            </div>
          </Card>
        )}

        {/* Filters */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                <SelectItem value="maharashtra">Maharashtra</SelectItem>
                <SelectItem value="gujarat">Gujarat</SelectItem>
                <SelectItem value="punjab">Punjab</SelectItem>
                <SelectItem value="karnataka">Karnataka</SelectItem>
                <SelectItem value="telangana">Telangana</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedAge} onValueChange={setSelectedAge}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Age Group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ages</SelectItem>
                <SelectItem value="16-17">16-17 years</SelectItem>
                <SelectItem value="18-19">18-19 years</SelectItem>
                <SelectItem value="20-21">20-21 years</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Leaderboard Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overall">Overall</TabsTrigger>
            <TabsTrigger value="vertical-jump">Vertical Jump</TabsTrigger>
            <TabsTrigger value="shuttle-run">Shuttle Run</TabsTrigger>
            <TabsTrigger value="sit-ups">Sit-ups</TabsTrigger>
          </TabsList>

          <TabsContent value="overall">
            <div className="space-y-4">
              {/* Top 3 Podium */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {leaderboardData.overall.slice(0, 3).map((athlete, index) => (
                  <Card key={athlete.rank} className={`p-6 text-center ${getRankBg(athlete.rank)}`}>
                    <div className="flex justify-center mb-4">
                      {getRankIcon(athlete.rank)}
                    </div>
                    <Avatar className="h-16 w-16 mx-auto mb-4">
                      <AvatarImage src={athlete.avatar} />
                      <AvatarFallback>{athlete.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <h3 className="mb-1">{athlete.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {athlete.district}, {athlete.state}
                    </p>
                    <div className="text-2xl mb-2">{athlete.overallScore}</div>
                    <div className="text-sm text-muted-foreground mb-4">
                      {athlete.testsCompleted}/6 tests completed
                    </div>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {athlete.badges.slice(0, 2).map((badge, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {getBadgeIcon(badge)}
                          <span className="ml-1">{badge}</span>
                        </Badge>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>

              {/* Rest of Rankings */}
              <Card>
                <div className="p-6">
                  <h3 className="mb-4">Complete Rankings</h3>
                  <div className="space-y-3">
                    {leaderboardData.overall.map((athlete) => (
                      <div 
                        key={athlete.rank} 
                        className={`flex items-center justify-between p-4 rounded-lg border ${
                          athlete.name === user.name ? 'bg-blue-50 border-blue-200' : 'bg-white'
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2 w-12">
                            {getRankIcon(athlete.rank)}
                            <span className="text-sm">#{athlete.rank}</span>
                          </div>
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={athlete.avatar} />
                            <AvatarFallback>{athlete.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="text-sm">{athlete.name}</div>
                            <div className="flex items-center text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3 mr-1" />
                              {athlete.district}, {athlete.state}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <div className="text-lg">{athlete.overallScore}</div>
                            <div className="text-xs text-muted-foreground">Score</div>
                          </div>
                          
                          <div className="text-center">
                            <div className="text-lg">{athlete.testsCompleted}/6</div>
                            <div className="text-xs text-muted-foreground">Tests</div>
                          </div>
                          
                          <div className="flex flex-wrap gap-1 max-w-32">
                            {athlete.badges.slice(0, 3).map((badge, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {getBadgeIcon(badge)}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="vertical-jump">
            <Card>
              <div className="p-6">
                <h3 className="mb-4">Vertical Jump Leaderboard</h3>
                <div className="space-y-3">
                  {leaderboardData['vertical-jump'].map((athlete) => (
                    <div key={athlete.rank} className="flex items-center justify-between p-4 bg-white rounded-lg border">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 w-12">
                          {getRankIcon(athlete.rank)}
                          <span className="text-sm">#{athlete.rank}</span>
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={athlete.avatar} />
                          <AvatarFallback>{athlete.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="text-sm">{athlete.name}</div>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3 mr-1" />
                            {athlete.district}, {athlete.state}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className="text-lg">{athlete.metric}</div>
                          <div className="text-xs text-muted-foreground">Best Jump</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-lg text-green-600">{athlete.improvement}</div>
                          <div className="text-xs text-muted-foreground">Improvement</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-lg">{athlete.score}</div>
                          <div className="text-xs text-muted-foreground">Score</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="shuttle-run">
            <Card>
              <div className="p-6">
                <h3 className="mb-4">Shuttle Run Leaderboard</h3>
                <div className="space-y-3">
                  {leaderboardData['shuttle-run'].map((athlete) => (
                    <div key={athlete.rank} className="flex items-center justify-between p-4 bg-white rounded-lg border">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 w-12">
                          {getRankIcon(athlete.rank)}
                          <span className="text-sm">#{athlete.rank}</span>
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={athlete.avatar} />
                          <AvatarFallback>{athlete.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="text-sm">{athlete.name}</div>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3 mr-1" />
                            {athlete.district}, {athlete.state}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className="text-lg">{athlete.metric}</div>
                          <div className="text-xs text-muted-foreground">Best Time</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-lg text-green-600">{athlete.improvement}</div>
                          <div className="text-xs text-muted-foreground">Improvement</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="text-lg">{athlete.score}</div>
                          <div className="text-xs text-muted-foreground">Score</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="sit-ups">
            <Card className="p-6">
              <div className="text-center text-muted-foreground">
                <Activity className="h-12 w-12 mx-auto mb-4" />
                <p>Sit-ups leaderboard will be available soon</p>
                <p className="text-sm">Complete your sit-ups assessment to see rankings</p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}