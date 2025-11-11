import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Shield, ShieldCheck, Mail, Edit2, Trash2 } from 'lucide-react';
import { useTeam } from '../context/TeamContext';
import { useTask } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';

const Users = () => {
  const { users, teams } = useTeam();
  const { tasks } = useTask();
  const { user: currentUser } = useAuth();
  
  const [filters, setFilters] = useState({
    role: 'all',
    team: 'all',
    status: 'all',
    search: ''
  });

  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);

  // Filter users based on search and filters
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                         user.email.toLowerCase().includes(filters.search.toLowerCase());
    const matchesRole = filters.role === 'all' || user.role === filters.role;
    const matchesTeam = filters.team === 'all' || user.teamId?.toString() === filters.team;
    const matchesStatus = filters.status === 'all' || user.status === filters.status;
    
    return matchesSearch && matchesRole && matchesTeam && matchesStatus;
  });

  const getUserTaskStats = (userId) => {
    const userEmail = users.find(u => u.id === userId)?.email;
    const userTasks = tasks.filter(task => task.assignedTo === userEmail);
    
    return {
      total: userTasks.length,
      completed: userTasks.filter(task => task.status === 'completed').length,
      inProgress: userTasks.filter(task => task.status === 'in-progress').length,
      overdue: userTasks.filter(task => 
        new Date(task.deadline) < new Date() && task.status !== 'completed'
      ).length
    };
  };

  const getTeamName = (teamId) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.name : 'No Team';
  };

  const UserCard = ({ user }) => {
    const taskStats = getUserTaskStats(user.id);
    const completionRate = taskStats.total > 0 ? Math.round((taskStats.completed / taskStats.total) * 100) : 0;

    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
              <p className="text-gray-600 text-sm">{user.email}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  user.role === 'admin' 
                    ? 'bg-purple-100 text-purple-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {user.role === 'admin' ? (
                    <>
                      <ShieldCheck className="h-3 w-3 mr-1" />
                      Admin
                    </>
                  ) : (
                    <>
                      <Shield className="h-3 w-3 mr-1" />
                      Member
                    </>
                  )}
                </span>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  user.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {user.status || 'Active'}
                </span>
              </div>
            </div>
          </div>
          
          {currentUser.role === 'admin' && (
            <div className="relative">
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreVertical className="h-5 w-5 text-gray-400" />
              </button>
            </div>
          )}
        </div>
        
        {/* Team Info */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Team:</span> {getTeamName(user.teamId)}
          </p>
        </div>
        
        {/* Task Stats */}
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
            <p className="text-xs text-gray-500">Active</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-red-600">{taskStats.overdue}</p>
            <p className="text-xs text-gray-500">Overdue</p>
          </div>
        </div>
        
        {/* Completion Rate */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Task Completion</span>
            <span>{completionRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
        
        {/* Member Since */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <span>Joined {format(new Date(user.createdAt), 'MMM yyyy')}</span>
          </div>
          
          <button
            onClick={() => {
              setSelectedUser(user);
              setShowUserModal(true);
            }}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            View Details
          </button>
        </div>
        
        {currentUser.role === 'admin' && (
          <div className="flex space-x-2 mt-4 pt-4 border-t border-gray-100">
            <button className="flex-1 bg-blue-50 text-blue-600 py-2 px-3 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center space-x-1">
              <Edit2 className="h-4 w-4" />
              <span>Edit</span>
            </button>
            <button className="bg-red-50 text-red-600 py-2 px-3 rounded-lg hover:bg-red-100 transition-colors">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    );
  };

  if (currentUser.role !== 'admin') {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <Shield className="h-12 w-12 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Access Denied</h3>
        <p className="text-gray-600">You don't have permission to view this page.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage team members and their permissions</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Invite User
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <select
            value={filters.role}
            onChange={(e) => setFilters({...filters, role: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="member">Member</option>
          </select>
          
          <select
            value={filters.team}
            onChange={(e) => setFilters({...filters, team: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Teams</option>
            {teams.map(team => (
              <option key={team.id} value={team.id}>{team.name}</option>
            ))}
            <option value="null">No Team</option>
          </select>
          
          <select
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <Shield className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
          <p className="text-gray-600">Try adjusting your search criteria.</p>
        </div>
      )}

      {/* User Detail Modal */}
      {showUserModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-screen overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <img
                  src={selectedUser.avatar}
                  alt={selectedUser.name}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedUser.name}</h2>
                  <p className="text-gray-600">{selectedUser.email}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      selectedUser.role === 'admin' 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {selectedUser.role === 'admin' ? 'Administrator' : 'Team Member'}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowUserModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* User Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">User Information</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Team:</span> {getTeamName(selectedUser.teamId)}</p>
                    <p><span className="font-medium">Role:</span> {selectedUser.role}</p>
                    <p><span className="font-medium">Status:</span> {selectedUser.status || 'Active'}</p>
                    <p><span className="font-medium">Joined:</span> {format(new Date(selectedUser.createdAt), 'MMMM dd, yyyy')}</p>
                  </div>
                </div>
              </div>
              
              {/* Task Statistics */}
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Task Statistics</h3>
                {(() => {
                  const stats = getUserTaskStats(selectedUser.id);
                  return (
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="bg-blue-50 p-3 rounded-lg text-center">
                        <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
                        <p className="text-blue-800">Total Tasks</p>
                      </div>
                      <div className="bg-green-50 p-3 rounded-lg text-center">
                        <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                        <p className="text-green-800">Completed</p>
                      </div>
                      <div className="bg-orange-50 p-3 rounded-lg text-center">
                        <p className="text-2xl font-bold text-orange-600">{stats.inProgress}</p>
                        <p className="text-orange-800">In Progress</p>
                      </div>
                      <div className="bg-red-50 p-3 rounded-lg text-center">
                        <p className="text-2xl font-bold text-red-600">{stats.overdue}</p>
                        <p className="text-red-800">Overdue</p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
            
            <div className="flex space-x-3 pt-6 border-t border-gray-200 mt-6">
              <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>Send Message</span>
              </button>
              <button className="bg-gray-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-700 flex items-center justify-center space-x-2">
                <Edit2 className="h-4 w-4" />
                <span>Edit User</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;