import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  ArrowLeft, 
  Clock, 
  Eye, 
  Heart,
  Share2,
  Search,
  TrendingUp,
  Play,
  MessageCircle,
  Bookmark,
  ExternalLink,
  Calendar,
  Trophy,
  Target,
  Users
} from 'lucide-react';
import { User as UserType, CurrentPage } from '../App';

interface NewsPageProps {
  user: UserType;
  onBack: () => void;
  onNavigate: (page: CurrentPage) => void;
}

export function NewsPage({ user, onBack, onNavigate }: NewsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('latest');

  const latestNews = [
    {
      id: 'news_001',
      title: 'India Wins Historic Gold in Asian Athletics Championship',
      summary: 'Young athlete Priya Sharma breaks national record in 400m sprint, securing India\'s first gold in the category after 15 years.',
      content: 'In a stunning display of athletic prowess, 19-year-old Priya Sharma from Maharashtra has brought glory to India by winning gold in the women\'s 400m sprint at the Asian Athletics Championship. Her timing of 50.21 seconds not only secured the gold medal but also shattered the previous national record.',
      category: 'Athletics',
      author: 'Sports Desk',
      authorImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=reporter1',
      publishedAt: '2024-12-28T10:30:00Z',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      views: 15420,
      likes: 892,
      comments: 234,
      trending: true,
      featured: true
    },
    {
      id: 'news_002',
      title: 'ChakraVyuha Platform Reaches 1 Million Athletes Milestone',
      summary: 'SAI\'s revolutionary fitness assessment platform celebrates major milestone with athletes from every state of India.',
      content: 'The ChakraVyuha platform, launched by the Sports Authority of India, has achieved a remarkable milestone by onboarding over 1 million athletes from across the country. The platform\'s AI-powered assessment system has democratized sports talent identification, reaching remote areas previously untouched by traditional scouting methods.',
      category: 'Technology',
      author: 'Tech Sports Reporter',
      authorImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=reporter2',
      publishedAt: '2024-12-28T08:15:00Z',
      image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&q=80',
      views: 28650,
      likes: 1543,
      comments: 456,
      trending: true,
      featured: false
    },
    {
      id: 'news_003',
      title: 'National Football Team Announces Squad for AFC Championship',
      summary: 'Young talents from Khelo India program make it to the national squad, showcasing grassroots development success.',
      content: 'The All India Football Federation today announced the national team squad for the upcoming AFC Championship. In a historic move, 8 out of 23 players are graduates of the Khelo India program, highlighting the success of grassroots football development in the country.',
      category: 'Football',
      author: 'Football Correspondent',
      authorImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=reporter3',
      publishedAt: '2024-12-27T16:45:00Z',
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
      views: 12340,
      likes: 678,
      comments: 189,
      trending: false,
      featured: false
    }
  ];

  const trendingNews = [
    {
      id: 'trend_001',
      title: 'Olympic Medalist Neeraj Chopra Launches Training Academy',
      summary: 'Javelin throw champion establishes world-class facility in Haryana',
      category: 'Athletics',
      publishedAt: '2024-12-27T14:20:00Z',
      views: 45230,
      trending: true
    },
    {
      id: 'trend_002',
      title: 'Women\'s Cricket Team Enters World Cup Semi-Finals',
      summary: 'Historic victory against Australia sets up clash with England',
      category: 'Cricket',
      publishedAt: '2024-12-27T12:10:00Z',
      views: 38920,
      trending: true
    }
  ];

  const liveUpdates = [
    {
      id: 'live_001',
      title: 'LIVE: National Swimming Championship - Day 2',
      status: 'ongoing',
      participants: 'Multiple events underway',
      time: '14:30 IST',
      viewers: 12450
    },
    {
      id: 'live_002',
      title: 'Badminton Championship Finals Starting Soon',
      status: 'starting-soon',
      participants: 'PV Sindhu vs Carolina Marin',
      time: '16:00 IST',
      viewers: 8920
    }
  ];

  const achievements = [
    {
      id: 'ach_001',
      athlete: 'Rahul Kumar',
      achievement: 'Breaks State Record in Long Jump',
      state: 'Punjab',
      sport: 'Athletics',
      value: '8.24m',
      date: '2024-12-27',
      image: 'https://api.dicebear.com/7.x/avatars/svg?seed=rahul'
    },
    {
      id: 'ach_002',
      athlete: 'Sneha Reddy',
      achievement: 'Qualifies for National Swimming Team',
      state: 'Telangana',
      sport: 'Swimming',
      value: '100m Freestyle',
      date: '2024-12-26',
      image: 'https://api.dicebear.com/7.x/avatars/svg?seed=sneha'
    }
  ];

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  const NewsCard = ({ article, featured = false }: { article: any, featured?: boolean }) => (
    <Card className={`overflow-hidden hover:shadow-lg transition-shadow ${featured ? 'lg:col-span-2' : ''}`}>
      <div className="relative">
        <img 
          src={article.image} 
          alt={article.title}
          className={`w-full object-cover ${featured ? 'h-64' : 'h-48'}`}
        />
        {article.trending && (
          <Badge className="absolute top-2 left-2 bg-red-500 text-white">
            <TrendingUp className="h-3 w-3 mr-1" />
            Trending
          </Badge>
        )}
        <Badge className="absolute top-2 right-2 bg-black/70 text-white">
          {article.category}
        </Badge>
      </div>
      
      <div className="p-6">
        <h3 className={`mb-3 ${featured ? 'text-xl' : ''}`}>{article.title}</h3>
        
        <p className="text-muted-foreground mb-4 line-clamp-2">
          {article.summary}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={article.authorImage} />
              <AvatarFallback>{article.author[0]}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">{article.author}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="h-4 w-4 mr-1" />
            {formatTimeAgo(article.publishedAt)}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Eye className="h-4 w-4 mr-1" />
              {article.views.toLocaleString()}
            </div>
            <div className="flex items-center">
              <Heart className="h-4 w-4 mr-1" />
              {article.likes}
            </div>
            <div className="flex items-center">
              <MessageCircle className="h-4 w-4 mr-1" />
              {article.comments}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Bookmark className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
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
              <h1>Sports News</h1>
              <Badge variant="outline">Daily Highlights</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={() => onNavigate('events')}>
                View Events
              </Button>
              <Button variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-red-600 to-blue-600 text-white rounded-lg p-8 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-white mb-4">Stay Updated with Sports India</h2>
            <p className="text-red-100 mb-6">
              Get the latest news, updates, and highlights from the world of Indian sports. From grassroots to professional levels.
            </p>
            <div className="flex space-x-4">
              <Button variant="secondary">
                <Calendar className="h-4 w-4 mr-2" />
                Today's Highlights
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-red-600">
                Breaking News
              </Button>
            </div>
          </div>
        </div>

        {/* Search */}
        <Card className="p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search sports news, athletes, events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="latest">Latest News</TabsTrigger>
                <TabsTrigger value="trending">Trending</TabsTrigger>
                <TabsTrigger value="live">Live Updates</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
              </TabsList>

              <TabsContent value="latest" className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {latestNews.map((article, index) => (
                    <NewsCard 
                      key={article.id} 
                      article={article} 
                      featured={index === 0 && article.featured} 
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="trending" className="mt-6">
                <div className="space-y-6">
                  {trendingNews.map((article, index) => (
                    <Card key={article.id} className="p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center justify-center w-8 h-8 bg-red-100 text-red-600 rounded-full">
                            <span className="text-sm">#{index + 1}</span>
                          </div>
                          <div>
                            <h4 className="mb-1">{article.title}</h4>
                            <p className="text-sm text-muted-foreground">{article.summary}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center text-sm text-muted-foreground mb-1">
                            <Eye className="h-4 w-4 mr-1" />
                            {article.views.toLocaleString()}
                          </div>
                          <Badge variant="outline">{article.category}</Badge>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="live" className="mt-6">
                <div className="space-y-6">
                  {liveUpdates.map((update) => (
                    <Card key={update.id} className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <div className={`w-3 h-3 rounded-full ${
                              update.status === 'ongoing' ? 'bg-red-500 animate-pulse' : 'bg-orange-500'
                            }`}></div>
                            <Badge variant={update.status === 'ongoing' ? 'default' : 'secondary'}>
                              {update.status === 'ongoing' ? 'LIVE' : 'Starting Soon'}
                            </Badge>
                          </div>
                          <div>
                            <h4 className="mb-1">{update.title}</h4>
                            <p className="text-sm text-muted-foreground">{update.participants}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm mb-1">{update.time}</div>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Users className="h-4 w-4 mr-1" />
                            {update.viewers.toLocaleString()} watching
                          </div>
                        </div>
                      </div>
                      <Button className="w-full mt-4">
                        <Play className="h-4 w-4 mr-2" />
                        {update.status === 'ongoing' ? 'Watch Live' : 'Set Reminder'}
                      </Button>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="achievements" className="mt-6">
                <div className="space-y-6">
                  {achievements.map((achievement) => (
                    <Card key={achievement.id} className="p-6">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={achievement.image} />
                          <AvatarFallback>{achievement.athlete[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="mb-1">{achievement.athlete}</h4>
                          <p className="text-sm text-muted-foreground mb-2">
                            {achievement.achievement}
                          </p>
                          <div className="flex items-center space-x-4 text-sm">
                            <Badge variant="outline">{achievement.sport}</Badge>
                            <span className="text-muted-foreground">{achievement.state}</span>
                            <span className="text-green-600">{achievement.value}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-1" />
                          <div className="text-xs text-muted-foreground">
                            {new Date(achievement.date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Breaking News */}
            <Card className="p-6 mb-6">
              <h3 className="mb-4 text-red-600">Breaking News</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-red-500 pl-4">
                  <p className="text-sm mb-1">Young swimmer sets new national record</p>
                  <p className="text-xs text-muted-foreground">2 minutes ago</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <p className="text-sm mb-1">Football team advances to finals</p>
                  <p className="text-xs text-muted-foreground">15 minutes ago</p>
                </div>
              </div>
            </Card>

            {/* Popular Categories */}
            <Card className="p-6 mb-6">
              <h3 className="mb-4">Popular Categories</h3>
              <div className="space-y-2">
                {['Athletics', 'Cricket', 'Football', 'Badminton', 'Swimming', 'Hockey'].map((category) => (
                  <div key={category} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer">
                    <span className="text-sm">{category}</span>
                    <Badge variant="outline" className="text-xs">
                      {Math.floor(Math.random() * 50) + 10}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Today's Schedule */}
            <Card className="p-6">
              <h3 className="mb-4">Today's Schedule</h3>
              <div className="space-y-3">
                <div className="text-sm">
                  <div className="flex justify-between mb-1">
                    <span>Swimming Finals</span>
                    <span className="text-muted-foreground">14:30</span>
                  </div>
                  <p className="text-xs text-muted-foreground">National Championship</p>
                </div>
                <div className="text-sm">
                  <div className="flex justify-between mb-1">
                    <span>Football Match</span>
                    <span className="text-muted-foreground">16:00</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Mumbai vs Delhi</p>
                </div>
                <div className="text-sm">
                  <div className="flex justify-between mb-1">
                    <span>Athletics Event</span>
                    <span className="text-muted-foreground">18:00</span>
                  </div>
                  <p className="text-xs text-muted-foreground">State Championship</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}