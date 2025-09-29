import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { AthleteDashboard } from './components/AthleteDashboard';
import { OfficialDashboard } from './components/OfficialDashboard';
import { ClubDashboard } from './components/ClubDashboard';
import { AcademicDashboard } from './components/AcademicDashboard';
import { VideoRecording } from './components/VideoRecording';
import { PerformanceAnalysis } from './components/PerformanceAnalysis';
import { Profile } from './components/Profile';
import { Leaderboard } from './components/Leaderboard';
import { EventsPage } from './components/EventsPage';
import { NewsPage } from './components/NewsPage';
import { SportsManagement } from './components/SportsManagement';
import { AcademicsPage } from './components/AcademicsPage';
import { FitnessTestsPage } from './components/FitnessTestsPage';
import { PublicPortal } from './components/PublicPortal';
import { PlayersManagement } from './components/PlayersManagement';
import { EventProposals } from './components/EventProposals';
import { TestCreation } from './components/TestCreation';
import fitnessTestsImage from 'figma:asset/1dac4ee0f4c5271ab567ecb6a2bbe5614040cb2a.png';

export type UserRole = 'athlete' | 'official' | 'club' | 'academic' | null;
export type CurrentPage = 'landing' | 'public-portal' | 'athlete-dashboard' | 'official-dashboard' | 'club-dashboard' | 'academic-dashboard' | 'recording' | 'analysis' | 'profile' | 'leaderboard' | 'events' | 'news' | 'sports-management' | 'academics' | 'fitness-tests' | 'players-management' | 'event-proposals' | 'test-creation';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  age?: number;
  gender?: 'male' | 'female';
  state?: string;
  district?: string;
  profileImage?: string;
  level?: number;
  xp?: number;
  totalXp?: number;
  tier?: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  organizationType?: 'sports_club' | 'educational_institution' | 'academy' | 'school' | 'college' | 'university';
  organizationName?: string;
  affiliations?: string[];
}

export interface Assessment {
  id: string;
  athleteId: string;
  testType: string;
  videoUrl?: string;
  results: any;
  aiVerified: boolean;
  score: number;
  timestamp: Date;
  benchmarkComparison: {
    percentile: number;
    category: 'excellent' | 'good' | 'average' | 'below-average';
  };
}

export interface FitnessTest {
  id: string;
  testNumber: string;
  name: string;
  qualityTested: string;
  description: string;
  instructions: string[];
  equipment: string[];
  scoringCriteria: {
    excellent: string;
    good: string;
    average: string;
    belowAverage: string;
  };
  ageCategories: {
    category: string;
    description: string;
    specificInstructions?: string;
  }[];
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<CurrentPage>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedTest, setSelectedTest] = useState<string>('');
  const [currentAssessment, setCurrentAssessment] = useState<Assessment | null>(null);

  const handleLogin = (role: UserRole) => {
    const getUserData = (role: UserRole) => {
      switch (role) {
        case 'athlete':
          return {
            name: 'Rahul Sharma',
            age: 19,
            gender: 'male' as const,
            district: 'Nashik',
            level: 12,
            xp: 750,
            totalXp: 2850,
            tier: 'Silver' as const
          };
        case 'official':
          return {
            name: 'Dr. Priya Gupta',
            age: 35,
            gender: 'female' as const,
            district: 'Mumbai',
            level: 25,
            xp: 2100,
            totalXp: 8700,
            tier: 'Gold' as const
          };
        case 'club':
          return {
            name: 'Mumbai Sports Club',
            age: undefined,
            gender: undefined,
            district: 'Mumbai',
            level: 18,
            xp: 1500,
            totalXp: 5200,
            tier: 'Gold' as const,
            organizationType: 'sports_club' as const,
            organizationName: 'Mumbai Sports Club',
            affiliations: ['Maharashtra State Sports Association', 'Athletics Federation of India']
          };
        case 'academic':
          return {
            name: 'Delhi University Sports Department',
            age: undefined,
            gender: undefined,
            district: 'New Delhi',
            level: 22,
            xp: 1800,
            totalXp: 6400,
            tier: 'Platinum' as const,
            organizationType: 'university' as const,
            organizationName: 'University of Delhi',
            affiliations: ['Association of Indian Universities', 'Delhi State Sports Council']
          };
        default:
          return {};
      }
    };

    const userData = getUserData(role);
    const mockUser: User = {
      id: `user_${Date.now()}`,
      role,
      state: 'Maharashtra',
      profileImage: `https://api.dicebear.com/7.x/avatars/svg?seed=${role}`,
      ...userData
    };
    
    setCurrentUser(mockUser);
    
    switch (role) {
      case 'athlete':
        setCurrentPage('athlete-dashboard');
        break;
      case 'official':
        setCurrentPage('official-dashboard');
        break;
      case 'club':
        setCurrentPage('club-dashboard');
        break;
      case 'academic':
        setCurrentPage('academic-dashboard');
        break;
      default:
        setCurrentPage('landing');
    }
  };

  const handleStartTest = (testType: string) => {
    setSelectedTest(testType);
    setCurrentPage('recording');
  };

  const handleCompleteRecording = (assessment: Assessment) => {
    setCurrentAssessment(assessment);
    setCurrentPage('analysis');
  };

  const navigateTo = (page: CurrentPage) => {
    setCurrentPage(page);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('landing');
  };

  return (
    <div className="min-h-screen bg-background">
      {currentPage === 'landing' && (
        <LandingPage onLogin={handleLogin} onNavigate={navigateTo} />
      )}
      
      {currentPage === 'public-portal' && (
        <PublicPortal onBack={() => navigateTo('landing')} onNavigate={navigateTo} />
      )}
      
      {currentPage === 'athlete-dashboard' && currentUser && (
        <AthleteDashboard 
          user={currentUser}
          onStartTest={handleStartTest}
          onNavigate={navigateTo}
          onLogout={handleLogout}
        />
      )}
      
      {currentPage === 'official-dashboard' && currentUser && (
        <OfficialDashboard 
          user={currentUser}
          onNavigate={navigateTo}
          onLogout={handleLogout}
        />
      )}
      
      {currentPage === 'recording' && currentUser && (
        <VideoRecording 
          user={currentUser}
          testType={selectedTest}
          onComplete={handleCompleteRecording}
          onBack={() => navigateTo('athlete-dashboard')}
        />
      )}
      
      {currentPage === 'analysis' && currentUser && currentAssessment && (
        <PerformanceAnalysis 
          user={currentUser}
          assessment={currentAssessment}
          onBack={() => navigateTo('athlete-dashboard')}
          onNavigate={navigateTo}
        />
      )}
      
      {currentPage === 'club-dashboard' && currentUser && (
        <ClubDashboard 
          user={currentUser}
          onNavigate={navigateTo}
          onLogout={handleLogout}
        />
      )}
      
      {currentPage === 'academic-dashboard' && currentUser && (
        <AcademicDashboard 
          user={currentUser}
          onNavigate={navigateTo}
          onLogout={handleLogout}
        />
      )}
      
      {currentPage === 'profile' && currentUser && (
        <Profile 
          user={currentUser}
          onBack={() => {
            switch (currentUser.role) {
              case 'athlete':
                navigateTo('athlete-dashboard');
                break;
              case 'official':
                navigateTo('official-dashboard');
                break;
              case 'club':
                navigateTo('club-dashboard');
                break;
              case 'academic':
                navigateTo('academic-dashboard');
                break;
              default:
                navigateTo('landing');
            }
          }}
        />
      )}
      
      {currentPage === 'leaderboard' && currentUser && (
        <Leaderboard 
          user={currentUser}
          onBack={() => navigateTo('athlete-dashboard')}
        />
      )}
      
      {currentPage === 'events' && currentUser && (
        <EventsPage 
          user={currentUser}
          onBack={() => {
            switch (currentUser.role) {
              case 'athlete':
                navigateTo('athlete-dashboard');
                break;
              case 'official':
                navigateTo('official-dashboard');
                break;
              case 'club':
                navigateTo('club-dashboard');
                break;
              case 'academic':
                navigateTo('academic-dashboard');
                break;
              default:
                navigateTo('landing');
            }
          }}
          onNavigate={navigateTo}
        />
      )}
      
      {currentPage === 'news' && currentUser && (
        <NewsPage 
          user={currentUser}
          onBack={() => {
            switch (currentUser.role) {
              case 'athlete':
                navigateTo('athlete-dashboard');
                break;
              case 'official':
                navigateTo('official-dashboard');
                break;
              case 'club':
                navigateTo('club-dashboard');
                break;
              case 'academic':
                navigateTo('academic-dashboard');
                break;
              default:
                navigateTo('landing');
            }
          }}
          onNavigate={navigateTo}
        />
      )}
      
      {currentPage === 'sports-management' && currentUser && (
        <SportsManagement 
          user={currentUser}
          onBack={() => {
            switch (currentUser.role) {
              case 'official':
                navigateTo('official-dashboard');
                break;
              case 'club':
                navigateTo('club-dashboard');
                break;
              case 'academic':
                navigateTo('academic-dashboard');
                break;
              default:
                navigateTo('landing');
            }
          }}
          onNavigate={navigateTo}
        />
      )}
      
      {currentPage === 'academics' && currentUser && (
        <AcademicsPage 
          user={currentUser}
          onBack={() => {
            switch (currentUser.role) {
              case 'athlete':
                navigateTo('athlete-dashboard');
                break;
              case 'official':
                navigateTo('official-dashboard');
                break;
              case 'club':
                navigateTo('club-dashboard');
                break;
              case 'academic':
                navigateTo('academic-dashboard');
                break;
              default:
                navigateTo('landing');
            }
          }}
          onNavigate={navigateTo}
        />
      )}
      
      {currentPage === 'fitness-tests' && currentUser && (
        <FitnessTestsPage 
          user={currentUser}
          onBack={() => {
            switch (currentUser.role) {
              case 'athlete':
                navigateTo('athlete-dashboard');
                break;
              case 'official':
                navigateTo('official-dashboard');
                break;
              case 'club':
                navigateTo('club-dashboard');
                break;
              case 'academic':
                navigateTo('academic-dashboard');
                break;
              default:
                navigateTo('landing');
            }
          }}
          onNavigate={navigateTo}
          onStartTest={handleStartTest}
        />
      )}
      
      {currentPage === 'players-management' && currentUser && (
        <PlayersManagement 
          user={currentUser}
          onBack={() => {
            switch (currentUser.role) {
              case 'club':
                navigateTo('club-dashboard');
                break;
              case 'academic':
                navigateTo('academic-dashboard');
                break;
              case 'official':
                navigateTo('official-dashboard');
                break;
              default:
                navigateTo('landing');
            }
          }}
          onNavigate={navigateTo}
        />
      )}
      
      {currentPage === 'event-proposals' && currentUser && (
        <EventProposals 
          user={currentUser}
          onBack={() => {
            switch (currentUser.role) {
              case 'club':
                navigateTo('club-dashboard');
                break;
              case 'academic':
                navigateTo('academic-dashboard');
                break;
              case 'official':
                navigateTo('official-dashboard');
                break;
              default:
                navigateTo('landing');
            }
          }}
          onNavigate={navigateTo}
        />
      )}
      
      {currentPage === 'test-creation' && currentUser && (
        <TestCreation 
          user={currentUser}
          onBack={() => {
            switch (currentUser.role) {
              case 'club':
                navigateTo('club-dashboard');
                break;
              case 'academic':
                navigateTo('academic-dashboard');
                break;
              default:
                navigateTo('landing');
            }
          }}
        />
      )}
    </div>
  );
}