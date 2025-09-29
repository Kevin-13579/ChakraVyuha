import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Play, Shield, Trophy, Smartphone, Wifi, Target } from 'lucide-react';
import { UserRole, CurrentPage } from '../App';

interface LandingPageProps {
  onLogin: (role: UserRole) => void;
  onNavigate: (page: CurrentPage) => void;
}

export function LandingPage({ onLogin, onNavigate }: LandingPageProps) {
  const features = [
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Mobile-First Design",
      description: "Works on entry-level smartphones with low bandwidth"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "AI-Powered Verification",
      description: "Advanced cheat detection and movement analysis"
    },
    {
      icon: <Trophy className="h-8 w-8" />,
      title: "Gamified Learning",
      description: "Level up with XP, badges, and tier-based achievements"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Standardized Tests",
      description: "Scientific fitness assessments with real-time analysis"
    },
    {
      icon: <Play className="h-8 w-8" />,
      title: "Sports Events Hub",
      description: "Discover and register for competitions across India"
    },
    {
      icon: <Wifi className="h-8 w-8" />,
      title: "Academic Integration",
      description: "Sports education, certifications, and career development"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="outline" className="mb-6 bg-white/80 backdrop-blur">
              Sports Authority of India Initiative
            </Badge>
            
            <h1 className="mb-6 bg-gradient-to-r from-blue-600 via-green-600 to-orange-600 bg-clip-text text-transparent">
              ChakraVyuha
            </h1>
            <p className="mb-8 text-xl text-muted-foreground max-w-2xl mx-auto">
              Democratizing sports talent assessment across India through AI-powered mobile technology. 
              Discover and nurture athletic potential from every corner of our nation.
            </p>
            
            <div className="space-y-6 mb-12">
              {/* Public Portal Access */}
              <div className="text-center">
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => onNavigate('public-portal')}
                  className="border-2 border-indigo-500 text-indigo-600 hover:bg-indigo-50 mb-4"
                >
                  🔍 Explore SAI Public Portal
                </Button>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Browse sports information, club profiles, academic institutions, competitions, and athlete achievements
                </p>
              </div>
              
              {/* Login Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-center max-w-4xl mx-auto">
                <Button 
                  size="lg" 
                  onClick={() => onLogin('athlete')}
                  className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                >
                  Join as Athlete
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => onLogin('official')}
                  className="border-2"
                >
                  SAI Official Login
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => onLogin('club')}
                  className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50"
                >
                  Sports Club Login
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => onLogin('academic')}
                  className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50"
                >
                  Academic Institution
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4">
                <div className="text-3xl mb-2">🎯</div>
                <p className="text-sm text-muted-foreground">Athletes Assessment</p>
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">🏛️</div>
                <p className="text-sm text-muted-foreground">SAI Officials</p>
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">🏅</div>
                <p className="text-sm text-muted-foreground">Sports Clubs</p>
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">🎓</div>
                <p className="text-sm text-muted-foreground">Academic Institutions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="mb-4">Revolutionary Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge technology meets grassroots sports development
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="text-blue-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Tests Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="mb-4">Standardized Assessment Tests</h2>
            <p className="text-muted-foreground">
              Scientific evaluation methods approved by Sports Authority of India
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Vertical Jump", icon: "⬆️", description: "Measures explosive leg power" },
              { name: "Shuttle Run", icon: "🏃", description: "Tests agility and speed" },
              { name: "Sit-ups", icon: "💪", description: "Core strength assessment" },
              { name: "Endurance Run", icon: "🏃‍♀️", description: "Cardiovascular fitness" },
              { name: "Height & Weight", icon: "📏", description: "Basic anthropometric data" },
              { name: "Flexibility", icon: "🤸", description: "Range of motion testing" }
            ].map((test, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="text-4xl mb-4">{test.icon}</div>
                <h3 className="mb-2">{test.name}</h3>
                <p className="text-sm text-muted-foreground">{test.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-white">Ready to Discover Your Athletic Potential?</h2>
          <p className="mb-8 text-blue-100 max-w-2xl mx-auto">
            Join thousands of aspiring athletes across India in this revolutionary talent assessment program.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => onLogin('athlete')}
            className="bg-white text-blue-600 hover:bg-blue-50"
          >
            Start Your Assessment Journey
          </Button>
        </div>
      </section>
    </div>
  );
}