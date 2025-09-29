import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Trophy,
  Search,
  Filter,
  Star,
  Heart,
  Share2,
  ExternalLink,
  Medal,
  Flag
} from 'lucide-react';
import { User as UserType, CurrentPage } from '../App';

interface EventsPageProps {
  user: UserType;
  onBack: () => void;
  onNavigate: (page: CurrentPage) => void;
}

export function EventsPage({ user, onBack, onNavigate }: EventsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedTab, setSelectedTab] = useState('upcoming');

  const upcomingEvents = [
    {
      id: 'evt_001',
      title: 'National Junior Athletics Championship',
      description: 'Premier athletics competition for young athletes across India',
      category: 'Athletics',
      date: '2025-01-15',
      endDate: '2025-01-18',
      location: 'Jawaharlal Nehru Stadium, New Delhi',
      state: 'Delhi',
      organizer: 'Athletics Federation of India',
      participants: 2500,
      registrationDeadline: '2025-01-05',
      ageGroup: '16-20 years',
      prizePool: '₹15,00,000',
      status: 'Open',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      events: ['100m Sprint', '200m Sprint', 'Long Jump', 'High Jump', 'Shot Put'],
      featured: true
    },
    {
      id: 'evt_002',
      title: 'All India Football Federation Youth Cup',
      description: 'National football championship for emerging talent',
      category: 'Football',
      date: '2025-01-20',
      endDate: '2025-02-05',
      location: 'Salt Lake Stadium, Kolkata',
      state: 'West Bengal',
      organizer: 'All India Football Federation',
      participants: 1200,
      registrationDeadline: '2025-01-10',
      ageGroup: '17-21 years',
      prizePool: '₹25,00,000',
      status: 'Open',
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
      events: ['Men\'s Tournament', 'Women\'s Tournament'],
      featured: true
    },
    {
      id: 'evt_003',
      title: 'National Swimming Championship',
      description: 'Elite swimming competition across multiple categories',
      category: 'Swimming',
      date: '2025-02-01',
      endDate: '2025-02-04',
      location: 'Dr. SPM Swimming Pool Complex, Delhi',
      state: 'Delhi',
      organizer: 'Swimming Federation of India',
      participants: 800,
      registrationDeadline: '2025-01-15',
      ageGroup: 'Open Category',
      prizePool: '₹12,00,000',
      status: 'Open',
      image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&q=80',
      events: ['Freestyle', 'Backstroke', 'Breaststroke', 'Butterfly'],
      featured: false
    },
    {
      id: 'evt_004',
      title: 'State Level Badminton Championship - Maharashtra',
      description: 'Maharashtra state badminton championship',
      category: 'Badminton',
      date: '2025-01-25',
      endDate: '2025-01-28',
      location: 'Shree Shiv Chhatrapati Sports Complex, Pune',
      state: 'Maharashtra',
      organizer: 'Maharashtra Badminton Association',
      participants: 600,
      registrationDeadline: '2025-01-18',
      ageGroup: '16-25 years',
      prizePool: '₹8,00,000',
      status: 'Open',
      image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80',
      events: ['Singles', 'Doubles', 'Mixed Doubles'],
      featured: false
    }
  ];

  const pastEvents = [
    {
      id: 'evt_p001',
      title: 'Khelo India Youth Games 2024',
      description: 'Multi-sport event for young athletes',
      category: 'Multi-Sport',
      date: '2024-12-15',
      endDate: '2024-12-25',
      location: 'Chennai, Tamil Nadu',
      state: 'Tamil Nadu',
      organizer: 'Sports Authority of India',
      participants: 8500,
      status: 'Completed',
      highlights: 'Record participation with 35 sports disciplines',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80'
    }
  ];

  const fitnessEvents = [
    {
      id: 'fit_001',
      title: 'ChakraVyuha National Fitness Challenge',
      description: 'Nation-wide fitness assessment and competition',
      category: 'Fitness',
      date: '2025-02-10',
      endDate: '2025-02-15',
      location: 'Virtual + Regional Centers',
      state: 'All India',
      organizer: 'Sports Authority of India',
      participants: 50000,
      registrationDeadline: '2025-02-05',
      ageGroup: '16-30 years',
      prizePool: '₹50,00,000',
      status: 'Open',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      events: ['Vertical Jump', 'Shuttle Run', 'Sit-ups', 'Endurance Run'],
      featured: true,
      virtual: true
    }
  ];

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getDaysUntil = (dateStr: string) => {
    const eventDate = new Date(dateStr);
    const today = new Date();
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open':
        return 'bg-green-100 text-green-800';
      case 'Closing Soon':
        return 'bg-orange-100 text-orange-800';
      case 'Closed':
        return 'bg-red-100 text-red-800';
      case 'Completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const EventCard = ({ event, showActions = true }: { event: any, showActions?: boolean }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-48 object-cover"
        />
        {event.featured && (
          <Badge className="absolute top-2 left-2 bg-yellow-500 text-yellow-900">
            <Star className="h-3 w-3 mr-1" />
            Featured
          </Badge>
        )}
        {event.virtual && (
          <Badge className="absolute top-2 right-2 bg-blue-500 text-white">
            Virtual
          </Badge>
        )}
        <Badge className={`absolute bottom-2 left-2 ${getStatusColor(event.status)}`}>
          {event.status}
        </Badge>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="line-clamp-2">{event.title}</h3>
          <Badge variant="outline">{event.category}</Badge>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {event.description}
        </p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 mr-2" />
            {formatDate(event.date)} {event.endDate && `- ${formatDate(event.endDate)}`}
          </div>
          
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-2" />
            {event.location}
          </div>
          
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="h-4 w-4 mr-2" />
            {event.participants.toLocaleString()} participants
          </div>
          
          {event.prizePool && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Trophy className="h-4 w-4 mr-2" />
              Prize Pool: {event.prizePool}
            </div>
          )}
        </div>
        
        {event.events && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {event.events.slice(0, 3).map((eventType: string, index: number) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {eventType}
                </Badge>
              ))}
              {event.events.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{event.events.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        )}
        
        {showActions && (
          <div className="flex items-center space-x-2">
            <Button className="flex-1">
              {event.status === 'Open' ? 'Register Now' : 'View Details'}
            </Button>
            <Button variant="outline" size="sm">
              <Heart className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        )}
        
        {event.registrationDeadline && event.status === 'Open' && (
          <div className="mt-3 p-2 bg-orange-50 rounded-lg">
            <p className="text-xs text-orange-800">
              Registration closes in {getDaysUntil(event.registrationDeadline)} days
            </p>
          </div>
        )}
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
              <h1>Sports Events</h1>
              <Badge variant="outline">All India</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={() => onNavigate('news')}>
                Sports News
              </Button>
              <Button variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                Official Calendar
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg p-8 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-white mb-4">Discover Sports Events Across India</h2>
            <p className="text-blue-100 mb-6">
              Find and participate in the best sporting events, competitions, and championships happening across the country.
            </p>
            <div className="flex space-x-4">
              <Button variant="secondary">
                <Flag className="h-4 w-4 mr-2" />
                View National Events
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Create Event
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search events, sports, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sport Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sports</SelectItem>
                <SelectItem value="athletics">Athletics</SelectItem>
                <SelectItem value="football">Football</SelectItem>
                <SelectItem value="cricket">Cricket</SelectItem>
                <SelectItem value="badminton">Badminton</SelectItem>
                <SelectItem value="swimming">Swimming</SelectItem>
                <SelectItem value="fitness">Fitness</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="State" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All States</SelectItem>
                <SelectItem value="delhi">Delhi</SelectItem>
                <SelectItem value="maharashtra">Maharashtra</SelectItem>
                <SelectItem value="west-bengal">West Bengal</SelectItem>
                <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                <SelectItem value="karnataka">Karnataka</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* Event Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
            <TabsTrigger value="fitness">Fitness Challenges</TabsTrigger>
            <TabsTrigger value="past">Past Events</TabsTrigger>
            <TabsTrigger value="registered">My Events</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="fitness" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fitnessEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="past" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map((event) => (
                <EventCard key={event.id} event={event} showActions={false} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="registered" className="mt-6">
            <Card className="p-6">
              <div className="text-center text-muted-foreground">
                <Medal className="h-12 w-12 mx-auto mb-4" />
                <p className="mb-2">No registered events yet</p>
                <p className="text-sm">Browse and register for events to see them here</p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}