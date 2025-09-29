import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { 
  Plus, 
  Calendar as CalendarIcon, 
  MapPin, 
  Users, 
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  Send,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { User as UserType } from '../App';

interface EventProposalsProps {
  user: UserType;
  onBack: () => void;
}

interface EventProposal {
  id: string;
  title: string;
  description: string;
  sport: string;
  category: string;
  startDate: Date;
  endDate: Date;
  venue: string;
  maxParticipants: number;
  registrationFee: number;
  organizerId: string;
  organizerName: string;
  organizerType: 'club' | 'academic';
  status: 'pending' | 'approved' | 'rejected' | 'draft';
  submittedDate: Date;
  reviewedDate?: Date;
  reviewedBy?: string;
  rejectionReason?: string;
  requirements: string;
  prizes: string;
  contactEmail: string;
  contactPhone: string;
  documents: string[];
}

export function EventProposals({ user, onBack }: EventProposalsProps) {
  const [selectedTab, setSelectedTab] = useState(user.role === 'official' ? 'pending-reviews' : 'my-proposals');
  const [isCreateProposalOpen, setIsCreateProposalOpen] = useState(false);
  const [selectedProposal, setSelectedProposal] = useState<EventProposal | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();

  // Mock proposals data
  const proposals: EventProposal[] = [
    {
      id: '1',
      title: 'Inter-Club Cricket Tournament',
      description: 'Annual cricket tournament for all affiliated clubs in Maharashtra',
      sport: 'Cricket',
      category: 'Under-21',
      startDate: new Date('2025-11-20'),
      endDate: new Date('2025-11-25'),
      venue: 'Mumbai Cricket Stadium',
      maxParticipants: 16,
      registrationFee: 5000,
      organizerId: user.id,
      organizerName: user.name!,
      organizerType: user.role as 'club' | 'academic',
      status: 'pending',
      submittedDate: new Date('2024-09-15'),
      requirements: 'Team must have minimum 15 players, valid insurance required',
      prizes: 'Winner: ₹50,000, Runner-up: ₹25,000, Third: ₹15,000',
      contactEmail: 'cricket@mumbaiclub.com',
      contactPhone: '+91 9876543210',
      documents: ['tournament_rules.pdf', 'venue_booking.pdf']
    },
    {
      id: '2',
      title: 'Swimming Championship 2025',
      description: 'State-level swimming competition for all age groups',
      sport: 'Swimming',
      category: 'All Categories',
      startDate: new Date('2025-12-10'),
      endDate: new Date('2025-12-12'),
      venue: 'Aquatic Sports Complex',
      maxParticipants: 200,
      registrationFee: 1000,
      organizerId: user.id,
      organizerName: user.name!,
      organizerType: user.role as 'club' | 'academic',
      status: 'approved',
      submittedDate: new Date('2024-08-20'),
      reviewedDate: new Date('2024-09-01'),
      reviewedBy: 'SAI Maharashtra',
      requirements: 'Medical certificate required, minimum qualifying time standards',
      prizes: 'Medals and certificates for top 3 in each category',
      contactEmail: 'swimming@aquaclub.com',
      contactPhone: '+91 9876543211',
      documents: ['pool_certification.pdf', 'safety_protocols.pdf']
    },
    {
      id: '3',
      title: 'Football League Season 6',
      description: 'Professional football league for youth development',
      sport: 'Football',
      category: 'Under-19',
      startDate: new Date('2025-10-15'),
      endDate: new Date('2026-03-30'),
      venue: 'Multiple Venues',
      maxParticipants: 12,
      registrationFee: 25000,
      organizerId: user.id,
      organizerName: user.name!,
      organizerType: user.role as 'club' | 'academic',
      status: 'rejected',
      submittedDate: new Date('2024-07-10'),
      reviewedDate: new Date('2024-08-15'),
      reviewedBy: 'SAI Football Division',
      rejectionReason: 'Insufficient venue arrangements and safety protocols not properly documented',
      requirements: 'FIFA certified grounds, qualified referees, medical support',
      prizes: 'Trophy and ₹1,00,000 prize money for winners',
      contactEmail: 'football@sportsacademy.com',
      contactPhone: '+91 9876543212',
      documents: ['league_format.pdf']
    }
  ];

  // Mock proposals for SAI officials to review (if user is official)
  const allProposals: EventProposal[] = [
    ...proposals,
    {
      id: '4',
      title: 'Basketball Championship',
      description: 'District level basketball tournament',
      sport: 'Basketball',
      category: 'Under-18',
      startDate: new Date('2025-11-01'),
      endDate: new Date('2025-11-03'),
      venue: 'Sports Complex Delhi',
      maxParticipants: 8,
      registrationFee: 3000,
      organizerId: 'other_club_1',
      organizerName: 'Delhi Basketball Club',
      organizerType: 'club',
      status: 'pending',
      submittedDate: new Date('2024-09-20'),
      requirements: 'Standard basketball court, qualified coaches',
      prizes: 'Trophies and medals',
      contactEmail: 'contact@delhibasketball.com',
      contactPhone: '+91 9876543213',
      documents: ['court_booking.pdf']
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="text-yellow-600 border-yellow-600">
          <AlertCircle className="h-3 w-3 mr-1" />
          Pending Review
        </Badge>;
      case 'approved':
        return <Badge variant="default" className="bg-green-100 text-green-800">
          <CheckCircle className="h-3 w-3 mr-1" />
          Approved
        </Badge>;
      case 'rejected':
        return <Badge variant="destructive">
          <XCircle className="h-3 w-3 mr-1" />
          Rejected
        </Badge>;
      case 'draft':
        return <Badge variant="secondary">
          <FileText className="h-3 w-3 mr-1" />
          Draft
        </Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleViewProposal = (proposal: EventProposal) => {
    setSelectedProposal(proposal);
    setIsViewModalOpen(true);
  };

  const handleApproveProposal = (proposalId: string) => {
    // Mock approval logic
    console.log('Approving proposal:', proposalId);
  };

  const handleRejectProposal = (proposalId: string) => {
    // Mock rejection logic
    console.log('Rejecting proposal:', proposalId);
  };

  const myProposals = proposals.filter(p => p.organizerId === user.id);
  const pendingReviews = user.role === 'official' ? 
    allProposals.filter(p => p.status === 'pending') : [];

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
                <h1 className="mb-1">Event Proposals</h1>
                <p className="text-sm text-muted-foreground">
                  {user.role === 'official' ? 
                    'Review and approve event proposals from clubs and institutions' :
                    'Submit and manage your event proposals'
                  }
                </p>
              </div>
            </div>
            {user.role !== 'official' && (
              <Button onClick={() => setIsCreateProposalOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                New Proposal
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="py-6">
        <div className="container mx-auto px-4">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="my-proposals">My Proposals</TabsTrigger>
              {user.role === 'official' && (
                <TabsTrigger value="pending-reviews">Pending Reviews</TabsTrigger>
              )}
              <TabsTrigger value="all-events">All Approved Events</TabsTrigger>
            </TabsList>

            <TabsContent value="my-proposals">
              <div className="space-y-6">
                {myProposals.length === 0 ? (
                  <Card className="p-12 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="mb-2">No proposals yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Start by creating your first event proposal
                    </p>
                    <Button onClick={() => setIsCreateProposalOpen(true)}>
                      Create Proposal
                    </Button>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {myProposals.map((proposal) => (
                      <Card key={proposal.id} className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="mb-2">{proposal.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              {proposal.description}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <CalendarIcon className="h-3 w-3" />
                                {proposal.startDate.toLocaleDateString('en-IN')}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {proposal.venue}
                              </span>
                            </div>
                          </div>
                          {getStatusBadge(proposal.status)}
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm mb-4">
                          <Badge variant="secondary">{proposal.sport}</Badge>
                          <Badge variant="outline">{proposal.category}</Badge>
                          <span className="text-muted-foreground">
                            ₹{proposal.registrationFee.toLocaleString()}
                          </span>
                        </div>

                        {proposal.status === 'rejected' && proposal.rejectionReason && (
                          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                            <p className="text-sm text-red-800">
                              <strong>Rejection Reason:</strong> {proposal.rejectionReason}
                            </p>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewProposal(proposal)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          {proposal.status === 'draft' || proposal.status === 'rejected' ? (
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                          ) : null}
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            {user.role === 'official' && (
              <TabsContent value="pending-reviews">
                <div className="space-y-6">
                  {pendingReviews.length === 0 ? (
                    <Card className="p-12 text-center">
                      <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h3 className="mb-2">No pending reviews</h3>
                      <p className="text-muted-foreground">
                        All proposals have been reviewed
                      </p>
                    </Card>
                  ) : (
                    <div className="space-y-4">
                      {pendingReviews.map((proposal) => (
                        <Card key={proposal.id} className="p-6">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-4 mb-2">
                                <h3>{proposal.title}</h3>
                                {getStatusBadge(proposal.status)}
                              </div>
                              <p className="text-sm text-muted-foreground mb-4">
                                {proposal.description}
                              </p>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div className="space-y-2 text-sm">
                                  <div className="flex items-center gap-2">
                                    <span className="text-muted-foreground">Organizer:</span>
                                    <span>{proposal.organizerName}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-muted-foreground">Sport:</span>
                                    <Badge variant="secondary">{proposal.sport}</Badge>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-muted-foreground">Date:</span>
                                    <span>{proposal.startDate.toLocaleDateString('en-IN')}</span>
                                  </div>
                                </div>
                                <div className="space-y-2 text-sm">
                                  <div className="flex items-center gap-2">
                                    <span className="text-muted-foreground">Venue:</span>
                                    <span>{proposal.venue}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-muted-foreground">Max Participants:</span>
                                    <span>{proposal.maxParticipants}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-muted-foreground">Registration Fee:</span>
                                    <span>₹{proposal.registrationFee.toLocaleString()}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex gap-3 pt-4 border-t">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleViewProposal(proposal)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              Review Details
                            </Button>
                            <Button 
                              variant="default" 
                              size="sm"
                              onClick={() => handleApproveProposal(proposal.id)}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button 
                              variant="destructive" 
                              size="sm"
                              onClick={() => handleRejectProposal(proposal.id)}
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>
            )}

            <TabsContent value="all-events">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {allProposals.filter(p => p.status === 'approved').map((proposal) => (
                    <Card key={proposal.id} className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="mb-2">{proposal.title}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {proposal.description}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <CalendarIcon className="h-3 w-3" />
                              {proposal.startDate.toLocaleDateString('en-IN')}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {proposal.venue}
                            </span>
                          </div>
                        </div>
                        {getStatusBadge(proposal.status)}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm">
                        <Badge variant="secondary">{proposal.sport}</Badge>
                        <Badge variant="outline">{proposal.category}</Badge>
                        <span className="text-muted-foreground">
                          by {proposal.organizerName}
                        </span>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Create Proposal Dialog */}
      <Dialog open={isCreateProposalOpen} onOpenChange={setIsCreateProposalOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Event Proposal</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Event Title</label>
              <Input placeholder="Enter event title" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Sport</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select sport" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cricket">Cricket</SelectItem>
                  <SelectItem value="football">Football</SelectItem>
                  <SelectItem value="basketball">Basketball</SelectItem>
                  <SelectItem value="swimming">Swimming</SelectItem>
                  <SelectItem value="athletics">Athletics</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea placeholder="Describe your event..." rows={3} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-12">Under-12</SelectItem>
                  <SelectItem value="under-15">Under-15</SelectItem>
                  <SelectItem value="under-18">Under-18</SelectItem>
                  <SelectItem value="under-21">Under-21</SelectItem>
                  <SelectItem value="senior">Senior</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Max Participants</label>
              <Input type="number" placeholder="Enter max participants" />
            </div>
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
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Venue</label>
              <Input placeholder="Enter venue details" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Registration Fee (₹)</label>
              <Input type="number" placeholder="Enter registration fee" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Contact Phone</label>
              <Input placeholder="Enter contact phone" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Contact Email</label>
              <Input type="email" placeholder="Enter contact email" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Requirements</label>
              <Textarea placeholder="List participation requirements..." rows={2} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Prizes</label>
              <Textarea placeholder="Describe prizes and awards..." rows={2} />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsCreateProposalOpen(false)}>
              Save as Draft
            </Button>
            <Button onClick={() => setIsCreateProposalOpen(false)}>
              <Send className="h-4 w-4 mr-2" />
              Submit for Review
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Proposal Details Dialog */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedProposal?.title}</DialogTitle>
          </DialogHeader>
          {selectedProposal && (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-2">
                {getStatusBadge(selectedProposal.status)}
                <Badge variant="secondary">{selectedProposal.sport}</Badge>
                <Badge variant="outline">{selectedProposal.category}</Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-2">Event Details</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      {selectedProposal.description}
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Start Date:</span>
                        <span>{selectedProposal.startDate.toLocaleDateString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">End Date:</span>
                        <span>{selectedProposal.endDate.toLocaleDateString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Venue:</span>
                        <span>{selectedProposal.venue}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Max Participants:</span>
                        <span>{selectedProposal.maxParticipants}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Registration Fee:</span>
                        <span>₹{selectedProposal.registrationFee.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="mb-2">Contact Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Email:</span>
                        <span>{selectedProposal.contactEmail}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Phone:</span>
                        <span>{selectedProposal.contactPhone}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-2">Requirements</h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedProposal.requirements}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="mb-2">Prizes</h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedProposal.prizes}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="mb-2">Documents</h4>
                    <div className="space-y-2">
                      {selectedProposal.documents.map((doc, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span>{doc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedProposal.status === 'rejected' && selectedProposal.rejectionReason && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="text-red-800 mb-2">Rejection Reason</h4>
                  <p className="text-sm text-red-700">{selectedProposal.rejectionReason}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}