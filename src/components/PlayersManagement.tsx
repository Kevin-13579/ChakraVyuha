import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal,
  Trophy,
  Target,
  TrendingUp,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Edit,
  Trash2,
  Award,
  Activity,
  User
} from 'lucide-react';
import { User as UserType } from '../App';

interface PlayersManagementProps {
  user: UserType;
  onBack: () => void;
}

interface Player {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  sport: string;
  position?: string;
  joinDate: Date;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  performanceRating: number;
  status: 'active' | 'inactive' | 'suspended';
  achievements: string[];
  lastAssessment?: Date;
  fitnessScore?: number;
  profileImage?: string;
}

export function PlayersManagement({ user, onBack }: PlayersManagementProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [isAddPlayerOpen, setIsAddPlayerOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  // Mock players data
  const players: Player[] = [
    {
      id: '1',
      name: 'Arjun Sharma',
      age: 19,
      gender: 'male',
      sport: 'Cricket',
      position: 'Batsman',
      joinDate: new Date('2024-01-15'),
      phone: '+91 9876543210',
      email: 'arjun.sharma@email.com',
      address: 'Mumbai, Maharashtra',
      emergencyContact: '+91 9876543211',
      performanceRating: 87,
      status: 'active',
      achievements: ['Best Batsman 2024', 'Century Club'],
      lastAssessment: new Date('2024-09-15'),
      fitnessScore: 89,
      profileImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=arjun'
    },
    {
      id: '2',
      name: 'Priya Patel',
      age: 17,
      gender: 'female',
      sport: 'Badminton',
      position: 'Singles Player',
      joinDate: new Date('2024-03-10'),
      phone: '+91 9876543212',
      email: 'priya.patel@email.com',
      address: 'Mumbai, Maharashtra',
      emergencyContact: '+91 9876543213',
      performanceRating: 92,
      status: 'active',
      achievements: ['State Champion 2024', 'Best Player Award'],
      lastAssessment: new Date('2024-09-20'),
      fitnessScore: 94,
      profileImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=priya'
    },
    {
      id: '3',
      name: 'Rohit Kumar',
      age: 20,
      gender: 'male',
      sport: 'Football',
      position: 'Midfielder',
      joinDate: new Date('2023-08-20'),
      phone: '+91 9876543214',
      email: 'rohit.kumar@email.com',
      address: 'Mumbai, Maharashtra',
      emergencyContact: '+91 9876543215',
      performanceRating: 85,
      status: 'active',
      achievements: ['Team Captain', 'Best Midfielder 2023'],
      lastAssessment: new Date('2024-09-10'),
      fitnessScore: 91,
      profileImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=rohit'
    },
    {
      id: '4',
      name: 'Sneha Singh',
      age: 18,
      gender: 'female',
      sport: 'Swimming',
      position: 'Freestyle',
      joinDate: new Date('2024-02-01'),
      phone: '+91 9876543216',
      email: 'sneha.singh@email.com',
      address: 'Mumbai, Maharashtra',
      emergencyContact: '+91 9876543217',
      performanceRating: 90,
      status: 'active',
      achievements: ['State Record Holder', 'Best Swimmer 2024'],
      lastAssessment: new Date('2024-09-25'),
      fitnessScore: 96,
      profileImage: 'https://api.dicebear.com/7.x/avatars/svg?seed=sneha'
    }
  ];

  const filteredPlayers = players.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         player.sport.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSport = selectedSport === 'all' || player.sport === selectedSport;
    const matchesStatus = selectedStatus === 'all' || player.status === selectedStatus;
    
    return matchesSearch && matchesSport && matchesStatus;
  });

  const sportsOptions = [...new Set(players.map(p => p.sport))];

  const stats = {
    totalPlayers: players.length,
    activePlayers: players.filter(p => p.status === 'active').length,
    averageRating: Math.round(players.reduce((sum, p) => sum + p.performanceRating, 0) / players.length),
    upcomingAssessments: players.filter(p => {
      if (!p.lastAssessment) return true;
      const daysSinceAssessment = (Date.now() - p.lastAssessment.getTime()) / (1000 * 60 * 60 * 24);
      return daysSinceAssessment > 30;
    }).length
  };

  const handleAddPlayer = () => {
    setIsAddPlayerOpen(true);
  };

  const handleEditPlayer = (player: Player) => {
    setSelectedPlayer(player);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default" className="bg-green-100 text-green-800">Active</Badge>;
      case 'inactive':
        return <Badge variant="secondary">Inactive</Badge>;
      case 'suspended':
        return <Badge variant="destructive">Suspended</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 90) return 'text-green-600';
    if (rating >= 80) return 'text-blue-600';
    if (rating >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack}>
                ← Back
              </Button>
              <div>
                <h1 className="mb-1">Players Management</h1>
                <p className="text-sm text-muted-foreground">
                  Manage your club's players and their performance
                </p>
              </div>
            </div>
            <Button onClick={handleAddPlayer}>
              <Plus className="h-4 w-4 mr-2" />
              Add Player
            </Button>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <section className="py-6 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl mb-1">{stats.totalPlayers}</div>
              <p className="text-sm text-muted-foreground">Total Players</p>
            </Card>
            <Card className="p-6 text-center">
              <Activity className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl mb-1">{stats.activePlayers}</div>
              <p className="text-sm text-muted-foreground">Active Players</p>
            </Card>
            <Card className="p-6 text-center">
              <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
              <div className="text-2xl mb-1">{stats.averageRating}</div>
              <p className="text-sm text-muted-foreground">Avg. Performance</p>
            </Card>
            <Card className="p-6 text-center">
              <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl mb-1">{stats.upcomingAssessments}</div>
              <p className="text-sm text-muted-foreground">Due Assessments</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-6">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="list" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="list">Players List</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="assessments">Assessments</TabsTrigger>
            </TabsList>

            <TabsContent value="list">
              {/* Filters */}
              <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search players..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedSport} onValueChange={setSelectedSport}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="All Sports" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sports</SelectItem>
                    {sportsOptions.map(sport => (
                      <SelectItem key={sport} value={sport}>{sport}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Players Table */}
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Player</TableHead>
                      <TableHead>Sport</TableHead>
                      <TableHead>Age</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Performance</TableHead>
                      <TableHead>Last Assessment</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPlayers.map((player) => (
                      <TableRow key={player.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={player.profileImage} />
                              <AvatarFallback>
                                {player.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{player.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {player.position}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{player.sport}</TableCell>
                        <TableCell>{player.age}</TableCell>
                        <TableCell>{getStatusBadge(player.status)}</TableCell>
                        <TableCell>
                          <span className={getRatingColor(player.performanceRating)}>
                            {player.performanceRating}%
                          </span>
                        </TableCell>
                        <TableCell>
                          {player.lastAssessment ? 
                            player.lastAssessment.toLocaleDateString('en-IN') : 
                            'Never'
                          }
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleEditPlayer(player)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="performance">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlayers.map((player) => (
                  <Card key={player.id} className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar>
                        <AvatarImage src={player.profileImage} />
                        <AvatarFallback>
                          {player.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="mb-1">{player.name}</h3>
                        <p className="text-sm text-muted-foreground">{player.sport}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Performance</span>
                        <span className={`font-medium ${getRatingColor(player.performanceRating)}`}>
                          {player.performanceRating}%
                        </span>
                      </div>
                      
                      {player.fitnessScore && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Fitness Score</span>
                          <span className="font-medium">{player.fitnessScore}%</span>
                        </div>
                      )}
                      
                      <div className="pt-2">
                        <h4 className="text-sm mb-2">Recent achievements:</h4>
                        <div className="space-y-1">
                          {player.achievements.slice(0, 2).map((achievement, index) => (
                            <Badge key={index} variant="secondary" className="text-xs mr-1">
                              {achievement}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="assessments">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2>Assessment Schedule</h2>
                    <p className="text-muted-foreground">Manage player fitness assessments</p>
                  </div>
                  <Button>
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Assessment
                  </Button>
                </div>

                <Card className="p-6">
                  <h3 className="mb-4">Due Assessments</h3>
                  <div className="space-y-4">
                    {players.filter(p => {
                      if (!p.lastAssessment) return true;
                      const daysSinceAssessment = (Date.now() - p.lastAssessment.getTime()) / (1000 * 60 * 60 * 24);
                      return daysSinceAssessment > 30;
                    }).map((player) => (
                      <div key={player.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={player.profileImage} />
                            <AvatarFallback>
                              {player.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{player.name}</div>
                            <div className="text-sm text-muted-foreground">
                              Last assessment: {player.lastAssessment ? 
                                player.lastAssessment.toLocaleDateString('en-IN') : 'Never'}
                            </div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          Schedule
                        </Button>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Add Player Dialog */}
      <Dialog open={isAddPlayerOpen} onOpenChange={setIsAddPlayerOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Player</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Full Name</label>
              <Input placeholder="Enter player name" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Age</label>
              <Input type="number" placeholder="Enter age" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Sport</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select sport" />
                </SelectTrigger>
                <SelectContent>
                  {sportsOptions.map(sport => (
                    <SelectItem key={sport} value={sport}>{sport}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Position</label>
              <Input placeholder="Enter position" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone</label>
              <Input placeholder="Enter phone number" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" placeholder="Enter email" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Address</label>
              <Input placeholder="Enter address" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Emergency Contact</label>
              <Input placeholder="Enter emergency contact" />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsAddPlayerOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsAddPlayerOpen(false)}>
              Add Player
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}