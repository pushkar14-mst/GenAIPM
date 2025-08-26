"use client";

import { useState } from "react";
import {
  Users,
  Plus,
  Search,
  Filter,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  Award,
  TrendingUp,
  Clock,
  UserPlus,
  Edit,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Loading } from "@/components/ui/loading";
import { MainLayout } from "@/components/layout/main-layout";

export default function TeamPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<any>(null);

  // Mock team data
  const teamMembers = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Frontend Developer",
      email: "sarah.chen@company.com",
      avatar: "SC",
      status: "online",
      skills: ["React", "TypeScript", "Next.js"],
      experience: "3 years",
      location: "San Francisco, CA",
      joinedDate: "2022-03-15",
      velocity: 24,
      completedTasks: 156,
      currentTasks: 3,
      performance: 4.8,
    },
    {
      id: 2,
      name: "Mike Johnson",
      role: "Backend Developer",
      email: "mike.johnson@company.com",
      avatar: "MJ",
      status: "online",
      skills: ["Python", "FastAPI", "PostgreSQL"],
      experience: "5 years",
      location: "New York, NY",
      joinedDate: "2021-08-20",
      velocity: 28,
      completedTasks: 203,
      currentTasks: 2,
      performance: 4.9,
    },
    {
      id: 3,
      name: "Alex Rodriguez",
      role: "DevOps Engineer",
      email: "alex.rodriguez@company.com",
      avatar: "AR",
      status: "away",
      skills: ["Docker", "Kubernetes", "AWS"],
      experience: "4 years",
      location: "Austin, TX",
      joinedDate: "2022-01-10",
      velocity: 22,
      completedTasks: 134,
      currentTasks: 4,
      performance: 4.7,
    },
    {
      id: 4,
      name: "Emma Wilson",
      role: "UI/UX Designer",
      email: "emma.wilson@company.com",
      avatar: "EW",
      status: "online",
      skills: ["Figma", "Sketch", "Adobe XD"],
      experience: "2 years",
      location: "Seattle, WA",
      joinedDate: "2023-02-28",
      velocity: 20,
      completedTasks: 89,
      currentTasks: 5,
      performance: 4.6,
    },
    {
      id: 5,
      name: "David Kim",
      role: "Product Manager",
      email: "david.kim@company.com",
      avatar: "DK",
      status: "offline",
      skills: ["Agile", "Scrum", "Product Strategy"],
      experience: "6 years",
      location: "Boston, MA",
      joinedDate: "2020-11-05",
      velocity: 18,
      completedTasks: 67,
      currentTasks: 1,
      performance: 4.8,
    },
  ];

  const filteredMembers = teamMembers.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  const handleAddMember = () => {
    setShowAddMemberModal(true);
  };

  const handleEditMember = (member: any) => {
    setSelectedMember(member);
    // You can implement edit functionality here
  };

  const handleDeleteMember = (memberId: number) => {
    // You can implement delete functionality here
    console.log("Delete member:", memberId);
  };

  const totalMembers = teamMembers.length;
  const onlineMembers = teamMembers.filter((m) => m.status === "online").length;
  const totalVelocity = teamMembers.reduce((sum, m) => sum + m.velocity, 0);
  const avgPerformance =
    teamMembers.reduce((sum, m) => sum + m.performance, 0) / totalMembers;

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Team</h1>
            <p className="text-muted-foreground">
              Manage your team members and their performance
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button onClick={handleAddMember}>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Member
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Total Members</p>
                  <p className="text-2xl font-bold">{totalMembers}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Online Now</p>
                  <p className="text-2xl font-bold">{onlineMembers}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Team Velocity</p>
                  <p className="text-2xl font-bold">{totalVelocity}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Star className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Avg Performance</p>
                  <p className="text-2xl font-bold">
                    {avgPerformance.toFixed(1)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search team members..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Team Members Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.map((member) => (
            <Card key={member.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {member.avatar}
                          </span>
                        </div>
                        <div
                          className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                            member.status === "online"
                              ? "bg-green-500"
                              : member.status === "away"
                              ? "bg-yellow-500"
                              : "bg-gray-500"
                          }`}
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold">{member.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {member.role}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleEditMember(member)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-500 hover:text-red-700"
                        onClick={() => handleDeleteMember(member.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Mail className="h-3 w-3" />
                      <span>{member.email}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>{member.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>
                        Joined{" "}
                        {new Date(member.joinedDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="text-sm font-medium mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-1">
                      {member.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Performance Stats */}
                  <div className="grid grid-cols-3 gap-4 pt-2 border-t">
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">
                        {member.velocity}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Velocity
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">
                        {member.completedTasks}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Completed
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">
                        {member.performance}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Rating
                      </div>
                    </div>
                  </div>

                  {/* Current Tasks */}
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm text-muted-foreground">
                      Current Tasks: {member.currentTasks}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        member.status === "online"
                          ? "border-green-200 text-green-700"
                          : member.status === "away"
                          ? "border-yellow-200 text-yellow-700"
                          : "border-gray-200 text-gray-700"
                      }`}
                    >
                      {member.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add Member Modal */}
        {showAddMemberModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background rounded-lg shadow-lg max-w-md w-full mx-4">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold">Add Team Member</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowAddMemberModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Name</label>
                  <Input placeholder="Enter full name" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Role</label>
                  <Input placeholder="Enter job title" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Email
                  </label>
                  <Input type="email" placeholder="Enter email address" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Skills
                  </label>
                  <Input placeholder="React, TypeScript, Node.js" />
                </div>
                <div className="flex items-center space-x-2 pt-4">
                  <Button className="flex-1">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Add Member
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowAddMemberModal(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
