import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Trophy, 
  Users, 
  GraduationCap, 
  Building2, 
  Calendar, 
  MapPin,
  Search,
  Filter,
  Star,
  Medal,
  Target,
  TrendingUp,
  Award,
  FileText,
  ArrowLeft,
  Eye
} from 'lucide-react';
import { CurrentPage } from '../App';

interface PublicPortalProps {
  onBack: () => void;
  onNavigate: (page: CurrentPage) => void;
}

export function PublicPortal({ onBack, onNavigate }: PublicPortalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('all');

  // Mock data for different categories
  const sportsCategories = [
    { name: 'Athletics', athletes: 15420, clubs: 245, icon: '🏃‍♂️' },
    { name: 'Cricket', athletes: 8930, clubs: 156, icon: '🏏' },
    { name: 'Football', athletes: 12650, clubs: 189, icon: '⚽' },
    { name: 'Badminton', athletes: 6780, clubs: 134, icon: '🏸' },
    { name: 'Swimming', athletes: 4320, clubs: 78, icon: '🏊‍♀️' },
    { name: 'Boxing', athletes: 3450, clubs: 67, icon: '🥊' },
    { name: 'Wrestling', athletes: 2890, clubs: 45, icon: '🤼‍♂️' },
    { name: 'Weightlifting', athletes: 1560, clubs: 32, icon: '🏋️‍♂️' }
  ];

  const topAthletes = [
    { name: 'Priya Sharma', sport: 'Athletics', state: 'Maharashtra', rating: 98, achievements: 12, tier: 'Diamond' },
    { name: 'Arjun Kumar', sport: 'Swimming', state: 'Karnataka', rating: 96, achievements: 8, tier: 'Platinum' },
    { name: 'Sneha Patel', sport: 'Badminton', state: 'Gujarat', rating: 95, achievements: 15, tier: 'Diamond' },
    { name: 'Rohit Singh', sport: 'Wrestling', state: 'Punjab', rating: 94, achievements: 10, tier: 'Platinum' },
    { name: 'Kavya Reddy', sport: 'Athletics', state: 'Telangana', rating: 93, achievements: 7, tier: 'Gold' },
    { name: 'Vikram Joshi', sport: 'Boxing', state: 'Rajasthan', rating: 92, achievements: 9, tier: 'Gold' }
  ];

  const topClubs = [
    { name: 'Mumbai Sports Club', location: 'Mumbai, Maharashtra', members: 247, rating: 4.8, sports: ['Swimming', 'Athletics'] },
    { name: 'Bangalore Athletic Center', location: 'Bangalore, Karnataka', members: 198, rating: 4.7, sports: ['Athletics', 'Badminton'] },
    { name: 'Delhi Sports Academy', location: 'New Delhi, Delhi', members: 324, rating: 4.9, sports: ['Cricket', 'Football'] },
    { name: 'Chennai Swimming Club', location: 'Chennai, Tamil Nadu', members: 156, rating: 4.6, sports: ['Swimming', 'Water Polo'] },
    { name: 'Kolkata Football Club', location: 'Kolkata, West Bengal', members: 289, rating: 4.8, sports: ['Football', 'Athletics'] }
  ];

  const academicInstitutions = [
    { name: 'Delhi University Sports Department', location: 'New Delhi, Delhi', students: 1247, programs: 18, type: 'University' },
    { name: 'Mumbai Sports Institute', location: 'Mumbai, Maharashtra', students: 856, programs: 12, type: 'Institute' },
    { name: 'Bangalore Sports College', location: 'Bangalore, Karnataka', students: 543, programs: 15, type: 'College' },
    { name: 'Chennai Athletic Academy', location: 'Chennai, Tamil Nadu', students: 432, programs: 8, type: 'Academy' },
    { name: 'Pune Sports University', location: 'Pune, Maharashtra', students: 967, programs: 22, type: 'University' }
  ];

  const upcomingCompetitions = [
    { name: 'National Athletics Championship', date: '2024-03-15', location: 'New Delhi', participants: 1250, status: 'Open' },
    { name: 'Inter-State Swimming Meet', date: '2024-03-22', location: 'Mumbai', participants: 456, status: 'Registration Closing' },
    { name: 'Youth Football League', date: '2024-04-05', location: 'Kolkata', participants: 2340, status: 'Open' },
    { name: 'Badminton National Championships', date: '2024-04-12', location: 'Hyderabad', participants: 678, status: 'Open' },
    { name: 'Wrestling State Championships', date: '2024-04-20', location: 'Chandigarh', participants: 234, status: 'Open' }
  ];

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Diamond': return 'bg-blue-100 text-blue-800';
      case 'Platinum': return 'bg-gray-100 text-gray-800';
      case 'Gold': return 'bg-yellow-100 text-yellow-800';
      case 'Silver': return 'bg-slate-100 text-slate-800';
      default: return 'bg-orange-100 text-orange-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-green-100 text-green-800';
      case 'Registration Closing': return 'bg-orange-100 text-orange-800';
      case 'Closed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
              <div>
                <h1 className="text-2xl font-bold">SAI Public Portal</h1>
                <p className="text-sm text-muted-foreground">Explore India's Sports Ecosystem</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search athletes, clubs, institutions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-80"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sai">SAI Info</TabsTrigger>
            <TabsTrigger value="sports">Sports</TabsTrigger>
            <TabsTrigger value="athletes">Athletes</TabsTrigger>
            <TabsTrigger value="clubs">Clubs</TabsTrigger>
            <TabsTrigger value="academics">Academics</TabsTrigger>
            <TabsTrigger value="competitions">Competitions</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Statistics Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Athletes</p>
                    <p className="text-3xl font-bold">56,342</p>
                    <p className="text-sm text-green-600">+12% this month</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Sports Clubs</p>
                    <p className="text-3xl font-bold">1,247</p>
                    <p className="text-sm text-green-600">+8% this month</p>
                  </div>
                  <Building2 className="h-8 w-8 text-orange-600" />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Institutions</p>
                    <p className="text-3xl font-bold">456</p>
                    <p className="text-sm text-green-600">+5% this month</p>
                  </div>
                  <GraduationCap className="h-8 w-8 text-purple-600" />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Competitions</p>
                    <p className="text-3xl font-bold">89</p>
                    <p className="text-sm text-blue-600">Active events</p>
                  </div>
                  <Trophy className="h-8 w-8 text-green-600" />
                </div>
              </Card>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-center">
                  <div className="text-4xl mb-4">🏃‍♂️</div>
                  <h3 className="font-semibold mb-2">Find Athletes</h3>
                  <p className="text-sm text-muted-foreground">Discover talented athletes across India</p>
                </div>
              </Card>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-center">
                  <div className="text-4xl mb-4">🏛️</div>
                  <h3 className="font-semibold mb-2">Sports Clubs</h3>
                  <p className="text-sm text-muted-foreground">Browse registered sports clubs</p>
                </div>
              </Card>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-center">
                  <div className="text-4xl mb-4">🎓</div>
                  <h3 className="font-semibold mb-2">Academic Programs</h3>
                  <p className="text-sm text-muted-foreground">Sports education and training</p>
                </div>
              </Card>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-center">
                  <div className="text-4xl mb-4">🏆</div>
                  <h3 className="font-semibold mb-2">Competitions</h3>
                  <p className="text-sm text-muted-foreground">Upcoming sports events</p>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* SAI Information Tab */}
          <TabsContent value="sai" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Sports Authority of India</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The apex national sports body of India, responsible for developing sports in the country and nurturing talent at the grassroots level.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <Card className="p-6">
                <div className="text-center">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="font-semibold mb-2">Our Mission</h3>
                  <p className="text-sm text-muted-foreground">
                    To promote and develop sports throughout the country and achieve excellence in competitive sports
                  </p>
                </div>
              </Card>
              <Card className="p-6">
                <div className="text-center">
                  <div className="text-4xl mb-4">👁️</div>
                  <h3 className="font-semibold mb-2">Our Vision</h3>
                  <p className="text-sm text-muted-foreground">
                    To establish India as a leading sporting nation by creating a comprehensive sports ecosystem
                  </p>
                </div>
              </Card>
              <Card className="p-6">
                <div className="text-center">
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="font-semibold mb-2">Our Values</h3>
                  <p className="text-sm text-muted-foreground">
                    Excellence, Integrity, Inclusivity, Innovation, and Athlete-centric approach
                  </p>
                </div>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Key Programs</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">National Sports Talent Search Scheme (NSTSS)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Sports Excellence Programs</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Coaching Education & Certification</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm">Sports Science & Medicine</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-sm">Infrastructure Development</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Achievements</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Olympic Medals (Recent Games)</span>
                    <Badge variant="secondary">7 Medals</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Athletes Supported</span>
                    <Badge variant="secondary">2,500+</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Training Centers</span>
                    <Badge variant="secondary">68 Centers</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Coaches Certified</span>
                    <Badge variant="secondary">15,000+</Badge>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Headquarters</h4>
                  <p className="text-sm text-muted-foreground">
                    Jawaharlal Nehru Stadium Complex<br />
                    Lodhi Road, New Delhi - 110003<br />
                    Phone: +91-11-24362224<br />
                    Email: info@sai.gov.in
                  </p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Regional Centers</h4>
                  <p className="text-sm text-muted-foreground">
                    68 Training Centers across India<br />
                    Regional offices in all states<br />
                    Specialized training facilities<br />
                    Sports Science Centers
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Sports Tab */}
          <TabsContent value="sports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sportsCategories.map((sport, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="text-center">
                    <div className="text-4xl mb-4">{sport.icon}</div>
                    <h3 className="font-semibold mb-2">{sport.name}</h3>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>{sport.athletes.toLocaleString()} Athletes</p>
                      <p>{sport.clubs} Clubs</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Athletes Tab */}
          <TabsContent value="athletes" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2>Top Athletes</h2>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter by Sport
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topAthletes.map((athlete, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-start space-x-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avatars/svg?seed=${athlete.name}`} />
                      <AvatarFallback>{athlete.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold">{athlete.name}</h3>
                      <p className="text-sm text-muted-foreground">{athlete.sport}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{athlete.state}</span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <Badge variant="secondary" className={getTierColor(athlete.tier)}>
                          {athlete.tier}
                        </Badge>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Trophy className="h-3 w-3" />
                          <span>{athlete.achievements}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Clubs Tab */}
          <TabsContent value="clubs" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2>Sports Clubs</h2>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter by Location
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topClubs.map((club, index) => (
                <Card key={index} className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{club.name}</h3>
                        <div className="flex items-center space-x-1 mt-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{club.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs">{club.rating}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Members</span>
                        <span>{club.members}</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {club.sports.map((sport, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {sport}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button variant="outline" className="w-full" size="sm">
                      <Eye className="h-3 w-3 mr-2" />
                      View Profile
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Academics Tab */}
          <TabsContent value="academics" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2>Academic Institutions</h2>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter by Type
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {academicInstitutions.map((institution, index) => (
                <Card key={index} className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold">{institution.name}</h3>
                      <div className="flex items-center space-x-1 mt-1">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{institution.location}</span>
                      </div>
                      <Badge variant="outline" className="mt-2">
                        {institution.type}
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Students</span>
                        <span>{institution.students.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Programs</span>
                        <span>{institution.programs}</span>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full" size="sm">
                      <Eye className="h-3 w-3 mr-2" />
                      View Programs
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Competitions Tab */}
          <TabsContent value="competitions" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2>Upcoming Competitions</h2>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter by Sport
              </Button>
            </div>
            <div className="space-y-4">
              {upcomingCompetitions.map((competition, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold">{competition.name}</h3>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(competition.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>{competition.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-3 w-3" />
                          <span>{competition.participants.toLocaleString()} participants</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge variant="secondary" className={getStatusColor(competition.status)}>
                        {competition.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}