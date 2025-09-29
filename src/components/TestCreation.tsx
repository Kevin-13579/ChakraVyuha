import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { 
  Plus, 
  Target, 
  Users, 
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  Trash2,
  Send,
  ArrowLeft,
  UserCheck
} from 'lucide-react';
import { User as UserType, FitnessTest } from '../App';

interface TestCreationProps {
  user: UserType;
  onBack: () => void;
}

interface CustomTest {
  id: string;
  title: string;
  description: string;
  testTypes: string[];
  targetPlayers: 'all' | 'selected';
  selectedPlayers: string[];
  startDate: Date;
  endDate: Date;
  venue: string;
  instructions: string;
  maxAttempts: number;
  createdBy: string;
  createdDate: Date;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  participants: number;
  completions: number;
}

interface Player {
  id: string;
  name: string;
  sport: string;
  age: number;
  tier: string;
  lastActive: Date;
}

export function TestCreation({ user, onBack }: TestCreationProps) {
  const [selectedTab, setSelectedTab] = useState('my-tests');
  const [isCreateTestOpen, setIsCreateTestOpen] = useState(false);
  const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);
  const [targetType, setTargetType] = useState<'all' | 'selected'>('all');
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();

  // Standard SAI fitness tests
  const standardTests: FitnessTest[] = [
    {
      id: 'test-1',
      testNumber: 'Test 1',
      name: 'Height',
      qualityTested: 'Basic Anthropometric Data',
      description: 'Measurement of standing height using standardized techniques',
      instructions: ['Stand barefoot against a wall-mounted stadiometer', 'Keep heels together, touching the wall'],
      equipment: ['Wall-mounted stadiometer', 'Measurement form'],
      scoringCriteria: {
        excellent: 'Above 90th percentile for age/gender',
        good: '75th-90th percentile for age/gender',
        average: '25th-75th percentile for age/gender',
        belowAverage: 'Below 25th percentile for age/gender'
      },
      ageCategories: [{ category: 'All Ages', description: 'Standard height measurement protocol' }]
    },
    {
      id: 'test-3',
      testNumber: 'Test 3',
      name: 'Sit and Reach',
      qualityTested: 'Flexibility',
      description: 'Assessment of lower back and hamstring flexibility',
      instructions: ['Sit with legs extended, feet against box', 'Keep knees straight throughout test'],
      equipment: ['Sit and reach box', 'Measuring tape'],
      scoringCriteria: {
        excellent: '>20 cm beyond toes',
        good: '10-20 cm beyond toes',
        average: '0-10 cm beyond toes',
        belowAverage: 'Cannot reach toes'
      },
      ageCategories: [{ category: 'All Ages', description: 'Standard flexibility assessment' }]
    },
    {
      id: 'test-4',
      testNumber: 'Test 4',
      name: 'Standing Vertical Jump',
      qualityTested: 'Lower Body Explosive Strength',
      description: 'Measures explosive power of leg muscles',
      instructions: ['Stand beside marked wall with preferred arm up', 'Jump vertically using arm swing'],
      equipment: ['Marked wall or jump mat', 'Chalk for marking'],
      scoringCriteria: {
        excellent: '>50 cm jump height',
        good: '40-50 cm jump height',
        average: '30-40 cm jump height',
        belowAverage: '<30 cm jump height'
      },
      ageCategories: [{ category: 'All Ages', description: 'Explosive power assessment' }]
    }
  ];

  // Mock data for registered players
  const registeredPlayers: Player[] = [
    { id: '1', name: 'Rahul Sharma', sport: 'Cricket', age: 19, tier: 'Gold', lastActive: new Date('2024-09-20') },
    { id: '2', name: 'Priya Patel', sport: 'Swimming', age: 17, tier: 'Silver', lastActive: new Date('2024-09-18') },
    { id: '3', name: 'Arjun Singh', sport: 'Athletics', age: 20, tier: 'Platinum', lastActive: new Date('2024-09-22') },
    { id: '4', name: 'Sneha Reddy', sport: 'Badminton', age: 18, tier: 'Gold', lastActive: new Date('2024-09-19') },
    { id: '5', name: 'Vikram Kumar', sport: 'Football', age: 21, tier: 'Silver', lastActive: new Date('2024-09-21') },
    { id: '6', name: 'Ananya Joshi', sport: 'Boxing', age: 19, tier: 'Bronze', lastActive: new Date('2024-09-17') }
  ];

  // Mock data for created tests
  const myTests: CustomTest[] = [
    {
      id: '1',
      title: 'Pre-Season Fitness Assessment',
      description: 'Comprehensive fitness evaluation for all team members before the new season',
      testTypes: ['Sit and Reach', 'Standing Vertical Jump'],
      targetPlayers: 'all',
      selectedPlayers: [],
      startDate: new Date('2024-10-01'),
      endDate: new Date('2024-10-15'),
      venue: 'Main Training Ground',
      instructions: 'Complete all tests in one session with proper warm-up',
      maxAttempts: 2,
      createdBy: user.name!,
      createdDate: new Date('2024-09-15'),
      status: 'active',
      participants: 24,
      completions: 18
    },
    {
      id: '2',
      title: 'Elite Player Screening',
      description: 'Special assessment for potential scholarship candidates',
      testTypes: ['Height', 'Standing Vertical Jump'],
      targetPlayers: 'selected',
      selectedPlayers: ['1', '3', '4'],
      startDate: new Date('2024-09-25'),
      endDate: new Date('2024-09-30'),
      venue: 'Sports Complex Hall A',
      instructions: 'Individual sessions scheduled with sports science team',
      maxAttempts: 1,
      createdBy: user.name!,
      createdDate: new Date('2024-09-10'),
      status: 'completed',
      participants: 3,
      completions: 3
    }
  ];

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Platinum': return 'bg-gray-100 text-gray-800';
      case 'Gold': return 'bg-yellow-100 text-yellow-800';
      case 'Silver': return 'bg-slate-100 text-slate-800';
      case 'Bronze': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handlePlayerSelection = (playerId: string, checked: boolean) => {
    if (checked) {
      setSelectedPlayers([...selectedPlayers, playerId]);
    } else {
      setSelectedPlayers(selectedPlayers.filter(id => id !== playerId));
    }
  };

  const handleCreateTest = () => {
    console.log('Creating test with data:', {
      targetType,
      selectedPlayers,
      startDate,
      endDate
    });
    setIsCreateTestOpen(false);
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
                Back
              </Button>
              <div>
                <h1>Fitness Test Management</h1>
                <p className="text-sm text-muted-foreground">
                  Create and manage fitness tests for your {user.role === 'club' ? 'club members' : 'students'}
                </p>
              </div>
            </div>
            <Button onClick={() => setIsCreateTestOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Test
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="my-tests">My Tests</TabsTrigger>
            <TabsTrigger value="players">Registered Players</TabsTrigger>
            <TabsTrigger value="results">Test Results</TabsTrigger>
          </TabsList>

          {/* My Tests Tab */}
          <TabsContent value="my-tests" className="space-y-6">
            {myTests.length === 0 ? (
              <Card className="p-12 text-center">
                <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="mb-2">No tests created yet</h3>
                <p className="text-muted-foreground mb-4">
                  Create your first fitness test to evaluate your {user.role === 'club' ? 'club members' : 'students'}
                </p>
                <Button onClick={() => setIsCreateTestOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Test
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {myTests.map((test) => (
                  <Card key={test.id} className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3>{test.title}</h3>
                          <Badge variant="secondary" className={getStatusColor(test.status)}>
                            {test.status.charAt(0).toUpperCase() + test.status.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{test.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Test Types:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {test.testTypes.map((type, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {type}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Duration:</span>
                            <div className="flex items-center gap-1 mt-1">
                              <CalendarIcon className="h-3 w-3" />
                              <span>{test.startDate.toLocaleDateString()} - {test.endDate.toLocaleDateString()}</span>
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Participants:</span>
                            <div className="flex items-center gap-1 mt-1">
                              <Users className="h-3 w-3" />
                              <span>{test.participants} registered</span>
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Completion:</span>
                            <div className="flex items-center gap-1 mt-1">
                              <CheckCircle className="h-3 w-3" />
                              <span>{test.completions}/{test.participants} completed</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-4 border-t">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Users className="h-4 w-4 mr-1" />
                        View Results
                      </Button>
                      {test.status === 'draft' && (
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      )}
                      {test.status !== 'completed' && (
                        <Button variant="destructive" size="sm">
                          <XCircle className="h-4 w-4 mr-1" />
                          Cancel
                        </Button>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Players Tab */}
          <TabsContent value="players" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2>Registered {user.role === 'club' ? 'Club Members' : 'Students'}</h2>
              <Badge variant="outline">{registeredPlayers.length} total</Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {registeredPlayers.map((player) => (
                <Card key={player.id} className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4>{player.name}</h4>
                    <Badge variant="secondary" className={getTierColor(player.tier)}>
                      {player.tier}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Sport:</span>
                      <span>{player.sport}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Age:</span>
                      <span>{player.age} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Last Active:</span>
                      <span>{player.lastActive.toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    <Eye className="h-4 w-4 mr-1" />
                    View Profile
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results" className="space-y-6">
            <Card className="p-8 text-center">
              <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="mb-2">Test Results</h3>
              <p className="text-muted-foreground">
                View detailed performance analytics and progress tracking for all completed tests
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Create Test Dialog */}
      <Dialog open={isCreateTestOpen} onOpenChange={setIsCreateTestOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Fitness Test</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Test Title</label>
                <Input placeholder="Enter test title" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Venue</label>
                <Input placeholder="Test venue location" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea placeholder="Describe the purpose and goals of this test..." rows={3} />
            </div>

            {/* Test Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Select Tests</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {standardTests.map((test) => (
                  <div key={test.id} className="flex items-center space-x-2 p-3 border rounded-lg">
                    <Checkbox id={test.id} />
                    <label htmlFor={test.id} className="flex-1 cursor-pointer">
                      <div className="font-medium">{test.name}</div>
                      <div className="text-xs text-muted-foreground">{test.qualityTested}</div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Players */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Target Participants</label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="all-players"
                    name="target"
                    value="all"
                    checked={targetType === 'all'}
                    onChange={() => setTargetType('all')}
                  />
                  <label htmlFor="all-players" className="cursor-pointer">
                    All registered {user.role === 'club' ? 'members' : 'students'} ({registeredPlayers.length})
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="selected-players"
                    name="target"
                    value="selected"
                    checked={targetType === 'selected'}
                    onChange={() => setTargetType('selected')}
                  />
                  <label htmlFor="selected-players" className="cursor-pointer">
                    Selected {user.role === 'club' ? 'members' : 'students'} only
                  </label>
                </div>
              </div>

              {targetType === 'selected' && (
                <div className="mt-4 p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium">Select Participants</span>
                    <Badge variant="outline">{selectedPlayers.length} selected</Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                    {registeredPlayers.map((player) => (
                      <div key={player.id} className="flex items-center space-x-2 p-2">
                        <Checkbox 
                          id={`player-${player.id}`}
                          checked={selectedPlayers.includes(player.id)}
                          onCheckedChange={(checked) => handlePlayerSelection(player.id, checked as boolean)}
                        />
                        <label htmlFor={`player-${player.id}`} className="flex-1 cursor-pointer text-sm">
                          <div className="flex items-center justify-between">
                            <span>{player.name}</span>
                            <Badge variant="outline" className={getTierColor(player.tier)}>
                              {player.tier}
                            </Badge>
                          </div>
                          <div className="text-xs text-muted-foreground">{player.sport} • {player.age}y</div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Start Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? startDate.toLocaleDateString('en-IN') : 'Pick start date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={setStartDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">End Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {endDate ? endDate.toLocaleDateString('en-IN') : 'Pick end date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={endDate}
                      onSelect={setEndDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Additional Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Max Attempts per Test</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select max attempts" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Attempt</SelectItem>
                    <SelectItem value="2">2 Attempts</SelectItem>
                    <SelectItem value="3">3 Attempts</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Supervision Required</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select supervision level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="self">Self-administered</SelectItem>
                    <SelectItem value="coach">Coach supervision</SelectItem>
                    <SelectItem value="official">Official supervision</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Special Instructions</label>
              <Textarea placeholder="Any special instructions or requirements for participants..." rows={2} />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsCreateTestOpen(false)}>
              Save as Draft
            </Button>
            <Button onClick={handleCreateTest}>
              <Send className="h-4 w-4 mr-2" />
              Create Test
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}