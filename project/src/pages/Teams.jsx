import React, { useState } from 'react';
import { Plus, Users, MoreVertical, Edit2, Trash2, UserPlus, UserMinus } from 'lucide-react';
import { useTeam } from '../context/TeamContext';
import { useTask } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';

const Teams = () => {
  const { teams, users, createTeam, updateTeam, deleteTeam, addUserToTeam, removeUserFromTeam, getTeamMembers, getUsersWithoutTeam } = useTeam();
  const { tasks } = useTask();
  const { user } = useAuth();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [newTeam, setNewTeam] = useState({
    name: '',
    description: '',
    color: '#3B82F6'
  });

  const colors = [
    '#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', 
    '#EF4444', '#EC4899', '#06B6D4', '#84CC16'
  ];

  const handleCreateTeam = (e) => {
    e.preventDefault();
    if (!newTeam.name.trim()) return;

    createTeam(newTeam);
    setNewTeam({ name: '', description: '', color: '#3B82F6' });
    setShowCreateModal(false);
  };

  const handleDeleteTeam = (teamId) => {
    if (window.confirm('Are you sure you want to delete this team? This action cannot be undone.')) {
      deleteTeam(teamId);
    }
  };

  const getTeamTaskStats = (teamId) => {
    const teamTasks = tasks.filter(task => task.teamId === teamId);
    return {
      total: teamTasks.length,
      completed: teamTasks.filter(task => task.status === 'completed').length,
      inProgress: teamTasks.filter(task => task.status === 'in-progress').length,
      pending: teamTasks.filter(task => task.status === 'pending').length
    };
  };

  const TeamCard = ({ team }) => {
    const members = getTeamMembers(team.id);
    const taskStats = getTeamTaskStats(team.id);
    const completionRate = taskStats.total > 0 ? Math.round((taskStats.completed / taskStats.total) * 100) : 0;

    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div 
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: team.color }}
            ></div>
            <h3 className="text-lg font-semibold text-gray-900">{team.name}</h3>
          </div>
          
          {user.role === 'admin' && (
            <div className="relative">
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreVertical className="h-5 w-5 text-gray-400" />
              </button>
            </div>
          )}
        </div>
        
        <p className="text-gray-600 text-sm mb-4">{team.description}</p>
        
        {/* Team Stats */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          <div className="text-center">
            <p className="text-lg font-bold text-blue-600">{taskStats.total}</p>
            <p className="text-xs text-gray-500">Total</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-green-600">{taskStats.completed}</p>
            <p className="text-xs text-gray-500">Done</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-orange-600">{taskStats.inProgress}</p>
            <p className="text-xs text-gray-500">Progress</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-gray-600">{taskStats.pending}</p>
            <p className="text-xs text-gray-500">Pending</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Completion Rate</span>
            <span>{completionRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
        
        {/* Team Members */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">{members.length} members</span>
          </div>
          
          {user.role === 'admin' && (
            <button
              onClick={() => {
                setSelectedTeam(team);
                setShowMemberModal(true);
              }}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Manage
            </button>
          )}
        </div>
        
        {/* Member Avatars */}
        <div className="flex -space-x-2 mt-3">
          {members.slice(0, 5).map(member => (
            <img
              key={member.id}
              src={member.avatar}
              alt={member.name}
              title={member.name}
              className="w-8 h-8 rounded-full border-2 border-white"
            />
          ))}
          {members.length > 5 && (
            <div className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-xs text-gray-600">+{members.length - 5}</span>
            </div>
          )}
        </div>
        
        {user.role === 'admin' && (
          <div className="flex space-x-2 mt-4 pt-4 border-t border-gray-100">
            <button className="flex-1 bg-blue-50 text-blue-600 py-2 px-3 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center space-x-1">
              <Edit2 className="h-4 w-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => handleDeleteTeam(team.id)}
              className="bg-red-50 text-red-600 py-2 px-3 rounded-lg hover:bg-red-100 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teams</h1>
          <p className="text-gray-600">Manage your teams and members</p>
        </div>
        
        {user.role === 'admin' && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Create Team</span>
          </button>
        )}
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map(team => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>

      {teams.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Users className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No teams yet</h3>
          <p className="text-gray-600">Create your first team to start collaborating.</p>
        </div>
      )}

      {/* Create Team Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create New Team</h2>
            <form onSubmit={handleCreateTeam} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Team Name</label>
                <input
                  type="text"
                  value={newTeam.name}
                  onChange={(e) => setNewTeam({...newTeam, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter team name"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newTeam.description}
                  onChange={(e) => setNewTeam({...newTeam, description: e.target.value})}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe the team's purpose"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Team Color</label>
                <div className="flex space-x-2">
                  {colors.map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNewTeam({...newTeam, color})}
                      className={`w-8 h-8 rounded-full border-2 ${
                        newTeam.color === color ? 'border-gray-400' : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700"
                >
                  Create Team
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage Team Members Modal */}
      {showMemberModal && selectedTeam && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: selectedTeam.color }}
                ></div>
                <h2 className="text-xl font-bold text-gray-900">{selectedTeam.name} Members</h2>
              </div>
              <button
                onClick={() => setShowMemberModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            {/* Current Members */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-3">Current Members</h3>
              <div className="space-y-2">
                {getTeamMembers(selectedTeam.id).map(member => (
                  <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <img src={member.avatar} alt={member.name} className="w-8 h-8 rounded-full" />
                      <div>
                        <p className="font-medium text-gray-900">{member.name}</p>
                        <p className="text-sm text-gray-500">{member.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeUserFromTeam(member.id, selectedTeam.id)}
                      className="text-red-600 hover:text-red-800 p-1 rounded"
                    >
                      <UserMinus className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Available Users */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Add Members</h3>
              <div className="space-y-2">
                {getUsersWithoutTeam().map(availableUser => (
                  <div key={availableUser.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <img src={availableUser.avatar} alt={availableUser.name} className="w-8 h-8 rounded-full" />
                      <div>
                        <p className="font-medium text-gray-900">{availableUser.name}</p>
                        <p className="text-sm text-gray-500">{availableUser.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => addUserToTeam(availableUser.id, selectedTeam.id)}
                      className="text-blue-600 hover:text-blue-800 p-1 rounded"
                    >
                      <UserPlus className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                
                {getUsersWithoutTeam().length === 0 && (
                  <p className="text-gray-500 text-center py-4">No available users to add</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Teams;