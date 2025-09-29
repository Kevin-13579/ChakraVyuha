import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  Camera, 
  Square, 
  RotateCcw, 
  CheckCircle, 
  AlertCircle,
  Play,
  ArrowLeft,
  Smartphone,
  Timer,
  Eye
} from 'lucide-react';
import { User, Assessment } from '../App';

interface VideoRecordingProps {
  user: User;
  testType: string;
  onComplete: (assessment: Assessment) => void;
  onBack: () => void;
}

export function VideoRecording({ user, testType, onComplete, onBack }: VideoRecordingProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [phase, setPhase] = useState<'setup' | 'recording' | 'review' | 'analyzing'>('setup');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const intervalRef = useRef<NodeJS.Timeout>();

  const testConfig = {
    'vertical-jump': {
      name: 'Vertical Jump',
      instructions: [
        'Stand with feet shoulder-width apart',
        'Keep camera 2 meters away at hip level',
        'Jump as high as possible with both feet',
        'Land with both feet together'
      ],
      duration: 10,
      tips: 'Ensure the camera captures your full body from side view'
    },
    'shuttle-run': {
      name: 'Shuttle Run',
      instructions: [
        'Set up 10-meter markers',
        'Position camera to capture full running path',
        'Run back and forth between markers',
        'Touch the line with your hand at each end'
      ],
      duration: 30,
      tips: 'Camera should be positioned at the midpoint of the course'
    },
    'sit-ups': {
      name: 'Sit-ups',
      instructions: [
        'Lie on your back with knees bent',
        'Position camera to capture your side profile',
        'Cross arms over chest',
        'Perform sit-ups for 1 minute'
      ],
      duration: 60,
      tips: 'Ensure your shoulders and hips are visible throughout'
    },
    'endurance-run': {
      name: 'Endurance Run',
      instructions: [
        'Set up a measured running track',
        'Position camera to capture start/finish line',
        'Run at steady pace for duration',
        'Maintain consistent form'
      ],
      duration: 300,
      tips: 'Camera should have a wide view of the running area'
    }
  };

  const config = testConfig[testType as keyof typeof testConfig];

  useEffect(() => {
    if (isRecording) {
      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => {
          if (prev >= config.duration) {
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRecording, config.duration]);

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    setPhase('recording');
  };

  const stopRecording = () => {
    setIsRecording(false);
    setHasRecorded(true);
    setPhase('review');
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const retakeRecording = () => {
    setHasRecorded(false);
    setRecordingTime(0);
    setPhase('setup');
  };

  const submitRecording = () => {
    setPhase('analyzing');
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Simulate AI analysis progress
    const analysisInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(analysisInterval);
          setTimeout(() => {
            // Create mock assessment result
            const assessment: Assessment = {
              id: `assessment_${Date.now()}`,
              athleteId: user.id,
              testType: config.name,
              videoUrl: 'mock_video_url',
              results: generateMockResults(testType),
              aiVerified: true,
              score: Math.floor(Math.random() * 30) + 70, // 70-100 score
              timestamp: new Date(),
              benchmarkComparison: {
                percentile: Math.floor(Math.random() * 40) + 60, // 60-100 percentile
                category: 'good' as const
              }
            };
            onComplete(assessment);
          }, 1000);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 200);
  };

  const generateMockResults = (testType: string) => {
    switch (testType) {
      case 'vertical-jump':
        return {
          height: Math.floor(Math.random() * 20) + 50, // 50-70 cm
          attempts: 3,
          form_score: Math.floor(Math.random() * 20) + 80
        };
      case 'shuttle-run':
        return {
          time: (Math.random() * 3 + 10).toFixed(2), // 10-13 seconds
          consistency: Math.floor(Math.random() * 20) + 80,
          form_score: Math.floor(Math.random() * 20) + 75
        };
      case 'sit-ups':
        return {
          count: Math.floor(Math.random() * 20) + 30, // 30-50 reps
          form_score: Math.floor(Math.random() * 25) + 75,
          consistency: Math.floor(Math.random() * 20) + 80
        };
      case 'endurance-run':
        return {
          distance: (Math.random() * 0.5 + 1.5).toFixed(2), // 1.5-2.0 km
          pace: (Math.random() * 60 + 300).toFixed(0), // 5-6 min/km
          heart_rate: Math.floor(Math.random() * 30) + 150
        };
      default:
        return {};
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
              <h1>{config.name} Assessment</h1>
            </div>
            <Badge variant="outline">{user.name}</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {phase === 'setup' && (
          <div className="max-w-2xl mx-auto">
            <Card className="p-6 mb-6">
              <h2 className="mb-4">Setup Instructions</h2>
              <div className="space-y-4 mb-6">
                {config.instructions.map((instruction, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-sm">{instruction}</p>
                  </div>
                ))}
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex items-start space-x-2">
                  <Eye className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-800">{config.tips}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <Timer className="h-4 w-4 mr-1" />
                    Duration: {formatTime(config.duration)}
                  </div>
                  <div className="flex items-center">
                    <Smartphone className="h-4 w-4 mr-1" />
                    Camera required
                  </div>
                </div>
              </div>

              <Button onClick={startRecording} className="w-full" size="lg">
                <Camera className="h-5 w-5 mr-2" />
                Start Recording
              </Button>
            </Card>
          </div>
        )}

        {phase === 'recording' && (
          <div className="max-w-2xl mx-auto">
            <Card className="p-6">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-6 h-6 bg-red-500 rounded-full animate-pulse"></div>
                </div>
                <h2>Recording in Progress</h2>
                <div className="text-3xl mt-2">
                  {formatTime(recordingTime)} / {formatTime(config.duration)}
                </div>
                <Progress 
                  value={(recordingTime / config.duration) * 100} 
                  className="mt-4"
                />
              </div>

              <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center mb-6">
                <div className="text-center text-muted-foreground">
                  <Camera className="h-12 w-12 mx-auto mb-2" />
                  <p>Camera Feed</p>
                  <p className="text-sm">Simulated for demo</p>
                </div>
              </div>

              <div className="flex justify-center space-x-4">
                <Button onClick={stopRecording} variant="destructive" size="lg">
                  <Square className="h-5 w-5 mr-2" />
                  Stop Recording
                </Button>
              </div>
            </Card>
          </div>
        )}

        {phase === 'review' && (
          <div className="max-w-2xl mx-auto">
            <Card className="p-6">
              <div className="text-center mb-6">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h2>Recording Complete</h2>
                <p className="text-muted-foreground">
                  Duration: {formatTime(recordingTime)}
                </p>
              </div>

              <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center mb-6">
                <div className="text-center text-muted-foreground">
                  <Play className="h-12 w-12 mx-auto mb-2" />
                  <p>Recorded Video Preview</p>
                  <p className="text-sm">Click to review</p>
                </div>
              </div>

              <div className="flex justify-center space-x-4">
                <Button onClick={retakeRecording} variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Retake
                </Button>
                <Button onClick={submitRecording}>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Submit for Analysis
                </Button>
              </div>
            </Card>
          </div>
        )}

        {phase === 'analyzing' && (
          <div className="max-w-2xl mx-auto">
            <Card className="p-6">
              <div className="text-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
                <h2 className="mb-2">AI Analysis in Progress</h2>
                <p className="text-muted-foreground mb-6">
                  Our advanced algorithms are analyzing your performance...
                </p>
                
                <Progress value={analysisProgress} className="mb-4" />
                <p className="text-sm text-muted-foreground">
                  {Math.round(analysisProgress)}% Complete
                </p>

                <div className="mt-8 space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm">Video Quality Check</span>
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm">Movement Detection</span>
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm">Performance Analysis</span>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm">Benchmark Comparison</span>
                    <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}