import React, { createContext, useContext, useState, useEffect } from 'react';

const TeamContext = createContext();

export const useTeam = () => {
  const context = useContext(TeamContext);
  if (!context) {
    throw new Error('useTeam must be used within a TeamProvider');
  }
  return context;
};

export const TeamProvider = ({ children }) => {
  const [teams, setTeams] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Initialize with mock data
    const mockTeams = [
      {
        id: 1,
        name: 'Design Team',
        description: 'UI/UX Design and Frontend Development',
        members: ['john@example.com', 'sarah@example.com'],
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        color: '#3B82F6'
      },
      {
        id: 2,
        name: 'Backend Team',
        description: 'Server-side Development and API Management',
        members: ['jane@example.com', 'bob@example.com'],
        createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
        color: '#10B981'
      },
      {
        id: 3,
        name: 'QA Team',
        description: 'Quality Assurance and Testing',
        members: ['alice@example.com'],
        createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
        color: '#8B5CF6'
      }
    ];

    const mockUsers = [
      {
        id: 1,
        name: 'Manali',
        email: 'john@example.com',
        role: 'member',
        teamId: 1,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john@example.com',
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active'
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'member',
        teamId: 2,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane@example.com',
        createdAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active'
      },
      {
        id: 3,
        name: 'Bob Johnson',
        email: 'bob@example.com',
        role: 'member',
        teamId: 2,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob@example.com',
        createdAt: new Date(Date.now() - 26 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active'
      },
      {
        id: 4,
        name: 'Alice Wilson',
        email: 'alice@example.com',
        role: 'member',
        teamId: 3,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice@example.com',
        createdAt: new Date(Date.now() - 24 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active'
      },
      {
        id: 5,
        name: 'Sarah Connor',
        email: 'sarah@example.com',
        role: 'member',
        teamId: 1,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah@example.com',
        createdAt: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active'
      }
    ];
    
    const savedTeams = localStorage.getItem('teamflow_teams');
    const savedUsers = localStorage.getItem('teamflow_users');
    
    if (savedTeams) {
      setTeams(JSON.parse(savedTeams));
    } else {
      setTeams(mockTeams);
      localStorage.setItem('teamflow_teams', JSON.stringify(mockTeams));
    }
    
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      setUsers(mockUsers);
      localStorage.setItem('teamflow_users', JSON.stringify(mockUsers));
    }
  }, []);

  const saveTeams = (updatedTeams) => {
    setTeams(updatedTeams);
    localStorage.setItem('teamflow_teams', JSON.stringify(updatedTeams));
  };

  const saveUsers = (updatedUsers) => {
    setUsers(updatedUsers);
    localStorage.setItem('teamflow_users', JSON.stringify(updatedUsers));
  };

  const createTeam = (teamData) => {
    const newTeam = {
      id: Date.now(),
      ...teamData,
      members: teamData.members || [],
      createdAt: new Date().toISOString(),
      color: teamData.color || '#3B82F6'
    };
    
    const updatedTeams = [...teams, newTeam];
    saveTeams(updatedTeams);
    return newTeam;
  };

  const updateTeam = (teamId, updates) => {
    const updatedTeams = teams.map(team => 
      team.id === teamId 
        ? { ...team, ...updates }
        : team
    );
    saveTeams(updatedTeams);
    return updatedTeams.find(team => team.id === teamId);
  };

  const deleteTeam = (teamId) => {
    const updatedTeams = teams.filter(team => team.id !== teamId);
    saveTeams(updatedTeams);
    
    // Update users who were in this team
    const updatedUsers = users.map(user => 
      user.teamId === teamId 
        ? { ...user, teamId: null }
        : user
    );
    saveUsers(updatedUsers);
  };

  const addUserToTeam = (userId, teamId) => {
    const updatedUsers = users.map(user => 
      user.id === userId 
        ? { ...user, teamId }
        : user
    );
    saveUsers(updatedUsers);
    
    const user = users.find(u => u.id === userId);
    if (user) {
      const updatedTeams = teams.map(team => 
        team.id === teamId 
          ? { ...team, members: [...team.members, user.email] }
          : team
      );
      saveTeams(updatedTeams);
    }
  };

  const removeUserFromTeam = (userId, teamId) => {
    const updatedUsers = users.map(user => 
      user.id === userId 
        ? { ...user, teamId: null }
        : user
    );
    saveUsers(updatedUsers);
    
    const user = users.find(u => u.id === userId);
    if (user) {
      const updatedTeams = teams.map(team => 
        team.id === teamId 
          ? { ...team, members: team.members.filter(email => email !== user.email) }
          : team
      );
      saveTeams(updatedTeams);
    }
  };

  const getTeamMembers = (teamId) => {
    return users.filter(user => user.teamId === teamId);
  };

  const getUsersWithoutTeam = () => {
    return users.filter(user => !user.teamId);
  };

  const value = {
    teams,
    users,
    createTeam,
    updateTeam,
    deleteTeam,
    addUserToTeam,
    removeUserFromTeam,
    getTeamMembers,
    getUsersWithoutTeam
  };

  return (
    <TeamContext.Provider value={value}>
      {children}
    </TeamContext.Provider>
  );
};