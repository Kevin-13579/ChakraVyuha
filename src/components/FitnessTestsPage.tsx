import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  Play, 
  Target, 
  Clock, 
  Award,
  Info,
  CheckCircle2,
  AlertCircle,
  Ruler,
  Scale,
  Zap,
  Activity,
  Heart,
  Dumbbell
} from 'lucide-react';
import { User as UserType, CurrentPage, FitnessTest } from '../App';
import fitnessTestsImage from 'figma:asset/1dac4ee0f4c5271ab567ecb6a2bbe5614040cb2a.png';

interface FitnessTestsPageProps {
  user: UserType;
  onBack: () => void;
  onNavigate: (page: CurrentPage) => void;
  onStartTest: (testType: string) => void;
}

export function FitnessTestsPage({ user, onBack, onNavigate, onStartTest }: FitnessTestsPageProps) {
  const [selectedTest, setSelectedTest] = useState<FitnessTest | null>(null);
  
  // Only allow fitness tests for athletes and officials
  if (user.role !== 'athlete' && user.role !== 'official') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="mb-2">Access Restricted</h3>
          <p className="text-muted-foreground mb-4">
            Fitness tests are only available for athletes and SAI officials.
          </p>
          <Button onClick={onBack}>
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  const fitnessTests: FitnessTest[] = [
    {
      id: 'test-1',
      testNumber: 'Test 1',
      name: 'Height',
      qualityTested: 'Basic Anthropometric Data',
      description: 'Measurement of standing height using standardized techniques',
      instructions: [
        'Stand barefoot against a wall-mounted stadiometer',
        'Keep heels together, touching the wall',
        'Head in Frankfort horizontal plane',
        'Record measurement to nearest 0.1 cm'
      ],
      equipment: ['Wall-mounted stadiometer', 'Measurement form'],
      scoringCriteria: {
        excellent: 'Above 90th percentile for age/gender',
        good: '75th-90th percentile for age/gender',
        average: '25th-75th percentile for age/gender',
        belowAverage: 'Below 25th percentile for age/gender'
      },
      ageCategories: [
        { category: 'All Ages', description: 'Standard height measurement protocol' }
      ]
    },
    {
      id: 'test-2',
      testNumber: 'Test 2',
      name: 'Weight',
      qualityTested: 'Basic Anthropometric Data',
      description: 'Measurement of body weight using calibrated scales',
      instructions: [
        'Use calibrated digital scale',
        'Measure in minimal clothing',
        'Stand still in center of scale',
        'Record measurement to nearest 0.1 kg'
      ],
      equipment: ['Calibrated digital scale', 'Recording sheet'],
      scoringCriteria: {
        excellent: 'Optimal BMI range for age/gender',
        good: 'Normal BMI range',
        average: 'Slightly above/below normal range',
        belowAverage: 'Significantly outside normal range'
      },
      ageCategories: [
        { category: 'All Ages', description: 'Standard weight measurement protocol' }
      ]
    },
    {
      id: 'test-3',
      testNumber: 'Test 3',
      name: 'Sit and Reach',
      qualityTested: 'Flexibility',
      description: 'Assessment of lower back and hamstring flexibility',
      instructions: [
        'Sit with legs extended, feet against box',
        'Keep knees straight throughout test',
        'Reach forward slowly and hold for 2 seconds',
        'Record maximum reach distance'
      ],
      equipment: ['Sit and reach box', 'Measuring tape'],
      scoringCriteria: {
        excellent: '>20 cm beyond toes',
        good: '10-20 cm beyond toes',
        average: '0-10 cm beyond toes',
        belowAverage: 'Cannot reach toes'
      },
      ageCategories: [
        { category: 'All Ages', description: 'Standard flexibility assessment' }
      ]
    },
    {
      id: 'test-4',
      testNumber: 'Test 4',
      name: 'Standing Vertical Jump',
      qualityTested: 'Lower Body Explosive Strength',
      description: 'Measures explosive power of leg muscles',
      instructions: [
        'Stand beside marked wall with preferred arm up',
        'Mark highest reach point',
        'Jump vertically using arm swing',
        'Mark highest point touched during jump'
      ],
      equipment: ['Marked wall or jump mat', 'Chalk for marking'],
      scoringCriteria: {
        excellent: '>50 cm jump height',
        good: '40-50 cm jump height',
        average: '30-40 cm jump height',
        belowAverage: '<30 cm jump height'
      },
      ageCategories: [
        { category: 'All Ages', description: 'Explosive power assessment' }
      ]
    },
    {
      id: 'test-5',
      testNumber: 'Test 5',
      name: 'Standing Broad Jump',
      qualityTested: 'Lower Body Explosive Strength',
      description: 'Measures horizontal explosive power and coordination',
      instructions: [
        'Stand behind take-off line',
        'Use both feet for take-off simultaneously',
        'Swing arms to assist jump',
        'Land on both feet and measure from take-off line to nearest landing point'
      ],
      equipment: ['Non-slip surface', 'Measuring tape', 'Take-off line marker'],
      scoringCriteria: {
        excellent: '>200 cm distance',
        good: '180-200 cm distance',
        average: '150-180 cm distance',
        belowAverage: '<150 cm distance'
      },
      ageCategories: [
        { category: 'All Ages', description: 'Horizontal power assessment' }
      ]
    },
    {
      id: 'test-6',
      testNumber: 'Test 6',
      name: 'Medicine Ball Throw',
      qualityTested: 'Upper Body Strength',
      description: 'Assessment of upper body and core power',
      instructions: [
        'Sit with back against wall',
        'Hold medicine ball at chest level',
        'Throw ball as far as possible using chest pass motion',
        'Measure distance from wall to first bounce point'
      ],
      equipment: ['2kg medicine ball', 'Measuring tape', 'Wall support'],
      scoringCriteria: {
        excellent: '>4.5 meters',
        good: '3.5-4.5 meters',
        average: '2.5-3.5 meters',
        belowAverage: '<2.5 meters'
      },
      ageCategories: [
        { category: 'All Ages', description: 'Upper body power assessment' }
      ]
    },
    {
      id: 'test-7',
      testNumber: 'Test 7',
      name: '30mts Standing Start',
      qualityTested: 'Speed',
      description: 'Assessment of acceleration and maximum speed',
      instructions: [
        'Start in standing position behind start line',
        'Run maximum speed for 30 meters',
        'Time recorded from start signal to finish line',
        'Allow adequate warm-up before testing'
      ],
      equipment: ['30m marked track', 'Stopwatch', 'Starting cones'],
      scoringCriteria: {
        excellent: '<4.5 seconds',
        good: '4.5-5.0 seconds',
        average: '5.0-5.5 seconds',
        belowAverage: '>5.5 seconds'
      },
      ageCategories: [
        { category: 'All Ages', description: 'Speed and acceleration assessment' }
      ]
    },
    {
      id: 'test-8',
      testNumber: 'Test 8',
      name: '4 X 10 Mts Shuttle Run',
      qualityTested: 'Agility',
      description: 'Assessment of agility, coordination and change of direction',
      instructions: [
        'Run 10m, turn around and return to start',
        'Repeat for total of 4 lengths (40m total)',
        'Touch line with hand at each turn',
        'Record total time for completion'
      ],
      equipment: ['10m marked course', 'Stopwatch', 'Turning markers'],
      scoringCriteria: {
        excellent: '<11.0 seconds',
        good: '11.0-12.0 seconds',
        average: '12.0-13.0 seconds',
        belowAverage: '>13.0 seconds'
      },
      ageCategories: [
        { category: 'All Ages', description: 'Agility and coordination assessment' }
      ]
    },
    {
      id: 'test-9',
      testNumber: 'Test 9',
      name: 'Sit Ups',
      qualityTested: 'Core Strength',
      description: 'Assessment of abdominal muscle strength and endurance',
      instructions: [
        'Lie on back with knees bent at 90 degrees',
        'Hands behind head, partner holds feet',
        'Perform maximum sit-ups in 60 seconds',
        'Elbows must touch knees for valid repetition'
      ],
      equipment: ['Exercise mat', 'Stopwatch', 'Partner to hold feet'],
      scoringCriteria: {
        excellent: '>40 repetitions',
        good: '30-40 repetitions',
        average: '20-30 repetitions',
        belowAverage: '<20 repetitions'
      },
      ageCategories: [
        { category: 'All Ages', description: 'Core strength and endurance assessment' }
      ]
    },
    {
      id: 'test-10',
      testNumber: 'Test 10',
      name: 'Endurance Run',
      qualityTested: 'Endurance',
      description: 'Assessment of cardiovascular fitness and endurance',
      instructions: [
        'Maintain steady pace throughout run',
        'Complete distance in fastest time possible',
        'Walking is permitted but discouraged',
        'Record total time for completion'
      ],
      equipment: ['Marked track/course', 'Stopwatch', 'Distance markers'],
      scoringCriteria: {
        excellent: 'Top 10% for age group',
        good: 'Top 25% for age group',
        average: 'Average for age group',
        belowAverage: 'Below average for age group'
      },
      ageCategories: [
        { 
          category: 'U-12', 
          description: '800m run for athletes under 12 years',
          specificInstructions: 'Distance: 800 meters (2 laps of standard track)'
        },
        { 
          category: '12+ years', 
          description: '1.6km run for athletes 12 years and above',
          specificInstructions: 'Distance: 1600 meters (4 laps of standard track)'
        }
      ]
    }
  ];

  const getTestIcon = (testNumber: string) => {
    switch (testNumber) {
      case 'Test 1':
        return <Ruler className="h-6 w-6" />;
      case 'Test 2':
        return <Scale className="h-6 w-6" />;
      case 'Test 3':
        return <Activity className="h-6 w-6" />;
      case 'Test 4':
      case 'Test 5':
        return <Zap className="h-6 w-6" />;
      case 'Test 6':
        return <Dumbbell className="h-6 w-6" />;
      case 'Test 7':
      case 'Test 8':
        return <Activity className="h-6 w-6" />;
      case 'Test 9':
        return <Target className="h-6 w-6" />;
      case 'Test 10':
        return <Heart className="h-6 w-6" />;
      default:
        return <Target className="h-6 w-6" />;
    }
  };

  const getQualityColor = (quality: string) => {
    switch (quality.toLowerCase()) {
      case 'flexibility':
        return 'bg-green-100 text-green-800';
      case 'lower body explosive strength':
        return 'bg-blue-100 text-blue-800';
      case 'upper body strength':
        return 'bg-red-100 text-red-800';
      case 'speed':
        return 'bg-yellow-100 text-yellow-800';
      case 'agility':
        return 'bg-purple-100 text-purple-800';
      case 'core strength':
        return 'bg-orange-100 text-orange-800';
      case 'endurance':
        return 'bg-pink-100 text-pink-800';
      default:
        return 'bg-gray-100 text-gray-800';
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
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1>Fitness Assessment Tests</h1>
                <p className="text-sm text-muted-foreground">
                  Standardized tests approved by Sports Authority of India
                </p>
              </div>
            </div>
            <Badge variant="outline" className="bg-blue-50 text-blue-600">
              10 Standardized Tests
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Test Overview</TabsTrigger>
            <TabsTrigger value="tests">Individual Tests</TabsTrigger>
            <TabsTrigger value="reference">Reference Guide</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Reference Image */}
            <Card className="p-6">
              <h2 className="mb-4">Official SAI Fitness Assessment Tests</h2>
              <div className="bg-white rounded-lg border p-4 mb-4">
                <ImageWithFallback
                  src={fitnessTestsImage}
                  alt="Fitness Assessment Tests - Official SAI Reference"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                Reference: Sports Authority of India standardized fitness assessment protocol
              </p>
            </Card>

            {/* Test Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fitnessTests.map((test) => (
                <Card key={test.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => setSelectedTest(test)}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                        {getTestIcon(test.testNumber)}
                      </div>
                      <div>
                        <h3 className="font-medium">{test.name}</h3>
                        <p className="text-sm text-muted-foreground">{test.testNumber}</p>
                      </div>
                    </div>
                  </div>
                  
                  <Badge variant="secondary" className={`mb-3 ${getQualityColor(test.qualityTested)}`}>
                    {test.qualityTested}
                  </Badge>
                  
                  <p className="text-sm text-muted-foreground mb-4">{test.description}</p>
                  
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      onClick={(e) => {
                        e.stopPropagation();
                        onStartTest(test.id);
                      }}
                      className="flex-1"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Start Test
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTest(test);
                      }}
                    >
                      <Info className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Individual Tests Tab */}
          <TabsContent value="tests" className="space-y-6">
            {selectedTest ? (
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                      {getTestIcon(selectedTest.testNumber)}
                    </div>
                    <div>
                      <h2>{selectedTest.name}</h2>
                      <p className="text-muted-foreground">{selectedTest.testNumber}</p>
                    </div>
                  </div>
                  <Button onClick={() => onStartTest(selectedTest.id)}>
                    <Play className="h-4 w-4 mr-2" />
                    Start Test
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="mb-3">Test Description</h3>
                      <p className="text-muted-foreground">{selectedTest.description}</p>
                      <Badge variant="secondary" className={`mt-2 ${getQualityColor(selectedTest.qualityTested)}`}>
                        {selectedTest.qualityTested}
                      </Badge>
                    </div>

                    <div>
                      <h3 className="mb-3">Instructions</h3>
                      <ol className="space-y-2">
                        {selectedTest.instructions.map((instruction, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm">
                              {index + 1}
                            </span>
                            <span className="text-sm">{instruction}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <h3 className="mb-3">Required Equipment</h3>
                      <ul className="space-y-1">
                        {selectedTest.equipment.map((item, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="mb-3">Scoring Criteria</h3>
                      <div className="space-y-3">
                        <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                          <div className="flex items-center space-x-2 mb-1">
                            <Award className="h-4 w-4 text-green-600" />
                            <span className="font-medium text-green-800">Excellent</span>
                          </div>
                          <p className="text-sm text-green-700">{selectedTest.scoringCriteria.excellent}</p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex items-center space-x-2 mb-1">
                            <CheckCircle2 className="h-4 w-4 text-blue-600" />
                            <span className="font-medium text-blue-800">Good</span>
                          </div>
                          <p className="text-sm text-blue-700">{selectedTest.scoringCriteria.good}</p>
                        </div>
                        <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                          <div className="flex items-center space-x-2 mb-1">
                            <Target className="h-4 w-4 text-yellow-600" />
                            <span className="font-medium text-yellow-800">Average</span>
                          </div>
                          <p className="text-sm text-yellow-700">{selectedTest.scoringCriteria.average}</p>
                        </div>
                        <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                          <div className="flex items-center space-x-2 mb-1">
                            <AlertCircle className="h-4 w-4 text-red-600" />
                            <span className="font-medium text-red-800">Below Average</span>
                          </div>
                          <p className="text-sm text-red-700">{selectedTest.scoringCriteria.belowAverage}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="mb-3">Age Categories</h3>
                      <div className="space-y-2">
                        {selectedTest.ageCategories.map((category, index) => (
                          <div key={index} className="p-3 bg-muted/50 rounded-lg">
                            <p className="font-medium">{category.category}</p>
                            <p className="text-sm text-muted-foreground">{category.description}</p>
                            {category.specificInstructions && (
                              <p className="text-sm text-blue-600 mt-1">{category.specificInstructions}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="p-8 text-center">
                <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="mb-2">Select a Test</h3>
                <p className="text-muted-foreground">Choose a fitness test from the overview to see detailed instructions</p>
              </Card>
            )}
          </TabsContent>

          {/* Reference Guide Tab */}
          <TabsContent value="reference" className="space-y-6">
            <Card className="p-6">
              <h2 className="mb-4">Complete Test Reference</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-3 font-medium">S No</th>
                      <th className="text-left p-3 font-medium">Test Number</th>
                      <th className="text-left p-3 font-medium">Name of Test</th>
                      <th className="text-left p-3 font-medium">Quality Tested</th>
                      <th className="text-left p-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fitnessTests.map((test, index) => (
                      <tr key={test.id} className="border-b hover:bg-muted/30">
                        <td className="p-3">{index + 1}</td>
                        <td className="p-3">{test.testNumber}</td>
                        <td className="p-3 font-medium">{test.name}</td>
                        <td className="p-3">
                          <Badge variant="secondary" className={getQualityColor(test.qualityTested)}>
                            {test.qualityTested}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <div className="flex space-x-2">
                            <Button size="sm" onClick={() => onStartTest(test.id)}>
                              <Play className="h-3 w-3 mr-1" />
                              Start
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => setSelectedTest(test)}>
                              <Info className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4">Testing Guidelines</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="mb-2">General Instructions</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Ensure proper warm-up before testing</li>
                    <li>• Use standardized equipment and procedures</li>
                    <li>• Record accurate measurements</li>
                    <li>• Allow adequate rest between tests</li>
                    <li>• Maintain safe testing environment</li>
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2">Safety Considerations</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Check for medical clearance</li>
                    <li>• Monitor participants for fatigue</li>
                    <li>• Have emergency procedures ready</li>
                    <li>• Ensure proper hydration</li>
                    <li>• Stop test if participant feels unwell</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}