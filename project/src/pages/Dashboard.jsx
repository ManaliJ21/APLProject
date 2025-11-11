import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { CheckSquare, Clock, Users, AlertTriangle, TrendingUp } from 'lucide-react';
import { useTask } from '../context/TaskContext';
import { useTeam } from '../context/TeamContext';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { tasks, getTaskStats } = useTask();
  const { teams } = useTeam();
  const { user } = useAuth();
  
  const stats = getTaskStats();

  // Sample data for charts
  const taskStatusData = [
    { name: 'Pending', value: stats.pending, color: '#FCD34D' },
    { name: 'In Progress', value: stats.inProgress, color: '#60A5FA' },
    { name: 'Completed', value: stats.completed, color: '#34D399' },
    { name: 'Cancelled', value: stats.cancelled, color: '#F87171' }
  ];

  const teamTaskData = teams.map(team => ({
    name: team.name,
    tasks: tasks.filter(task => task.teamId === team.id).length,
    completed: tasks.filter(task => task.teamId === team.id && task.status === 'completed').length
  }));

  const weeklyProgressData = [
    { name: 'Mon', completed: 12, created: 15 },
    { name: 'Tue', completed: 19, created: 18 },
    { name: 'Wed', completed: 16, created: 20 },
    { name: 'Thu', completed: 24, created: 22 },
    { name: 'Fri', completed: 18, created: 16 },
    { name: 'Sat', completed: 8, created: 5 },
    { name: 'Sun', completed: 4, created: 3 }
  ];

  const recentTasks = tasks
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5);

  const StatCard = ({ icon: Icon, title, value, change, color }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <div className="flex items-center mt-2">
              <TrendingUp className={`h-4 w-4 ${change > 0 ? 'text-green-500' : 'text-red-500'}`} />
              <span className={`text-sm font-medium ml-1 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {change > 0 ? '+' : ''}{change}%
              </span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome back, {user.name}!</h1>
            <p className="text-blue-100">
              You have {stats.pending + stats.inProgress} active tasks and {stats.overdue} overdue items.
            </p>
          </div>
          
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={CheckSquare}
          title="Total Tasks"
          value={stats.total}
          change={12}
          color="bg-blue-500"
        />
        <StatCard
          icon={Clock}
          title="In Progress"
          value={stats.inProgress}
          change={-5}
          color="bg-orange-500"
        />
        <StatCard
          icon={Users}
          title="Team Members"
          value={teams.reduce((acc, team) => acc + team.members.length, 0)}
          change={8}
          color="bg-green-500"
        />
        <StatCard
          icon={AlertTriangle}
          title="Overdue Tasks"
          value={stats.overdue}
          change={-15}
          color="bg-red-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Status Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Task Status Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={taskStatusData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {taskStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Team Performance Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Task Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={teamTaskData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tasks" fill="#3B82F6" name="Total Tasks" />
              <Bar dataKey="completed" fill="#10B981" name="Completed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weekly Progress and Recent Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Progress Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Weekly Progress</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyProgressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="completed" stroke="#10B981" strokeWidth={3} name="Completed Tasks" />
              <Line type="monotone" dataKey="created" stroke="#3B82F6" strokeWidth={3} name="Created Tasks" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Tasks</h2>
          <div className="space-y-4">
            {recentTasks.map((task) => (
              <div key={task.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-3 h-3 rounded-full mt-2 flex-shrink-0 ${
                  task.status === 'completed' ? 'bg-green-500' : 
                  task.status === 'in-progress' ? 'bg-blue-500' : 'bg-yellow-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                  <p className="text-xs text-gray-500">{task.teamName}</p>
                  <div className="flex items-center mt-1">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${
                      `status-${task.status}`
                    }`}>
                      {task.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <CheckSquare className="h-6 w-6 text-blue-600" />
            <span className="font-medium text-blue-900">Create New Task</span>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <Users className="h-6 w-6 text-green-600" />
            <span className="font-medium text-green-900">Invite Team Member</span>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            
            <span className="font-medium text-purple-900">Schedule Meeting</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;