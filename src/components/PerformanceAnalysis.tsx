import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  Target, 
  Award,
  ArrowLeft,
  Share2,
  Download,
  Trophy,
  Activity,
  BarChart3
} from 'lucide-react';
import { User, Assessment, CurrentPage } from '../App';

interface PerformanceAnalysisProps {
  user: User;
  assessment: Assessment;
  onBack: () => void;
  onNavigate: (page: CurrentPage) => void;
}

export function PerformanceAnalysis({ user, assessment, onBack, onNavigate }: PerformanceAnalysisProps) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Excellent';
    if (score >= 75) return 'Good';
    if (score >= 60) return 'Average';
    return 'Needs Improvement';
  };

  const getBenchmarkColor = (percentile: number) => {
    if (percentile >= 90) return 'bg-green-500';
    if (percentile >= 75) return 'bg-blue-500';
    if (percentile >= 50) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const renderTestSpecificResults = () => {
    switch (assessment.testType) {
      case 'Vertical Jump':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.height} cm</div>
                <div className="text-sm text-muted-foreground">Jump Height</div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.attempts}</div>
                <div className="text-sm text-muted-foreground">Attempts</div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.form_score}%</div>
                <div className="text-sm text-muted-foreground">Form Score</div>
              </div>
            </Card>
          </div>
        );
      case 'Shuttle Run':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.time}s</div>
                <div className="text-sm text-muted-foreground">Best Time</div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.consistency}%</div>
                <div className="text-sm text-muted-foreground">Consistency</div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.form_score}%</div>
                <div className="text-sm text-muted-foreground">Form Score</div>
              </div>
            </Card>
          </div>
        );
      case 'Sit-ups':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.count}</div>
                <div className="text-sm text-muted-foreground">Repetitions</div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.form_score}%</div>
                <div className="text-sm text-muted-foreground">Form Score</div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.consistency}%</div>
                <div className="text-sm text-muted-foreground">Consistency</div>
              </div>
            </Card>
          </div>
        );
      case 'Endurance Run':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.distance} km</div>
                <div className="text-sm text-muted-foreground">Distance</div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{Math.floor(assessment.results.pace / 60)}:{(assessment.results.pace % 60).toString().padStart(2, '0')}</div>
                <div className="text-sm text-muted-foreground">Pace /km</div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-center">
                <div className="text-2xl mb-2">{assessment.results.heart_rate}</div>
                <div className="text-sm text-muted-foreground">Avg Heart Rate</div>
              </div>
            </Card>
          </div>
        );
      default:
        return null;
    }
  };

  const aiInsights = [
    {
      type: 'strength',
      icon: <CheckCircle className="h-5 w-5 text-green-600" />,
      title: 'Excellent Form',
      description: 'Your technique shows consistent proper form throughout the exercise'
    },
    {
      type: 'improvement',
      icon: <AlertTriangle className="h-5 w-5 text-orange-600" />,
      title: 'Consistency Opportunity',
      description: 'Focus on maintaining steady rhythm for better performance'
    },
    {
      type: 'recommendation',
      icon: <TrendingUp className="h-5 w-5 text-blue-600" />,
      title: 'Training Suggestion',
      description: 'Consider incorporating plyometric exercises to improve explosive power'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <h1>Performance Analysis</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Overall Score */}
        <Card className="p-6 mb-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-green-600 mr-2" />
              <h2>Assessment Complete</h2>
            </div>
            
            <div className={`text-6xl mb-2 ${getScoreColor(assessment.score)}`}>
              {assessment.score}
            </div>
            <div className="text-xl mb-4">{getScoreLabel(assessment.score)}</div>
            
            <Badge variant="outline" className="mb-4">
              {assessment.testType}
            </Badge>
            
            <div className="max-w-md mx-auto">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Your Score</span>
                <span>{assessment.benchmarkComparison.percentile}th percentile</span>
              </div>
              <div className="relative">
                <Progress value={assessment.benchmarkComparison.percentile} className="h-3" />
                <div 
                  className={`absolute top-0 h-3 w-2 ${getBenchmarkColor(assessment.benchmarkComparison.percentile)} rounded-full`}
                  style={{ left: `${assessment.benchmarkComparison.percentile}%` }}
                ></div>
              </div>
              <div className="text-sm text-muted-foreground mt-2">
                You scored better than {assessment.benchmarkComparison.percentile}% of athletes in your age group
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Detailed Results */}
          <div className="lg:col-span-2 space-y-8">
            {/* Test-Specific Results */}
            <div>
              <h3 className="mb-4">Performance Metrics</h3>
              {renderTestSpecificResults()}
            </div>

            {/* AI Analysis */}
            <div>
              <h3 className="mb-4">AI Analysis & Insights</h3>
              <div className="space-y-4">
                {aiInsights.map((insight, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-start space-x-3">
                      {insight.icon}
                      <div>
                        <h4 className="mb-1">{insight.title}</h4>
                        <p className="text-sm text-muted-foreground">{insight.description}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Movement Quality Analysis */}
            <div>
              <h3 className="mb-4">Movement Quality</h3>
              <Card className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm">Technique</span>
                      <span className="text-sm">85%</span>
                    </div>
                    <Progress value={85} className="mb-4" />
                    
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm">Consistency</span>
                      <span className="text-sm">78%</span>
                    </div>
                    <Progress value={78} className="mb-4" />
                    
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm">Power Output</span>
                      <span className="text-sm">92%</span>
                    </div>
                    <Progress value={92} />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Proper starting position</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Good range of motion</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <span className="text-sm">Slight timing variation</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Strong finish</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievement Unlocked */}
            <Card className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50">
              <div className="text-center">
                <Trophy className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                <h4 className="mb-2">Achievement Unlocked!</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  "Form Master" - Achieved excellent technique score
                </p>
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                  +50 XP
                </Badge>
              </div>
            </Card>

            {/* Benchmark Comparison */}
            <Card className="p-6">
              <h4 className="mb-4">Benchmark Comparison</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Your Age Group (19M)</span>
                    <span className="text-green-600">Above Average</span>
                  </div>
                  <Progress value={78} />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>State Level (Maharashtra)</span>
                    <span className="text-blue-600">Good</span>
                  </div>
                  <Progress value={65} />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>National Level</span>
                    <span className="text-orange-600">Average</span>
                  </div>
                  <Progress value={45} />
                </div>
              </div>
            </Card>

            {/* Next Steps */}
            <Card className="p-6">
              <h4 className="mb-4">Recommended Actions</h4>
              <div className="space-y-3">
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => onNavigate('leaderboard')}
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Leaderboard
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Activity className="h-4 w-4 mr-2" />
                  Training Plan
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Target className="h-4 w-4 mr-2" />
                  Set New Goal
                </Button>
              </div>
            </Card>

            {/* Performance History */}
            <Card className="p-6">
              <h4 className="mb-4">Recent Tests</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <div>
                    <div className="text-sm">Sit-ups</div>
                    <div className="text-xs text-muted-foreground">2 days ago</div>
                  </div>
                  <Badge variant="outline">82</Badge>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <div>
                    <div className="text-sm">Shuttle Run</div>
                    <div className="text-xs text-muted-foreground">1 week ago</div>
                  </div>
                  <Badge variant="outline">75</Badge>
                </div>
                <div className="flex justify-between items-center py-2">
                  <div>
                    <div className="text-sm">Height/Weight</div>
                    <div className="text-xs text-muted-foreground">2 weeks ago</div>
                  </div>
                  <Badge variant="outline">--</Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}