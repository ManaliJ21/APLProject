import React, { createContext, useContext, useState, useEffect } from 'react';

const TaskContext = createContext();

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    // Initialize with mock data
    const mockTasks = [
      {
        id: 1,
        title: 'Design User Interface',
        description: 'Create wireframes and mockups for the task management dashboard',
        assignedTo: 'john@example.com',
        assignedToName: 'Manali',
        teamId: 1,
        teamName: 'Design Team',
        status: 'in-progress',
        priority: 'high',
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'admin@teamflow.com',
        tags: ['design', 'ui/ux', 'frontend']
      },
      {
        id: 2,
        title: 'Implement Authentication',
        description: 'Set up JWT authentication with role-based access control',
        assignedTo: 'jane@example.com',
        assignedToName: 'Jane Smith',
        teamId: 2,
        teamName: 'Backend Team',
        status: 'completed',
        priority: 'urgent',
        deadline: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: 'admin@teamflow.com',
        tags: ['backend', 'auth', 'security']
      },
      {
        id: 3,
        title: 'Database Schema Design',
        description: 'Design MongoDB collections for users, tasks, and teams',
        assignedTo: 'bob@example.com',
        assignedToName: 'Bob Johnson',
        teamId: 2,
        teamName: 'Backend Team',
        status: 'pending',
        priority: 'medium',
        deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        createdBy: 'admin@teamflow.com',
        tags: ['database', 'backend', 'mongodb']
      },
      {
        id: 4,
        title: 'Write Unit Tests',
        description: 'Create comprehensive unit tests for all API endpoints',
        assignedTo: 'alice@example.com',
        assignedToName: 'Alice Wilson',
        teamId: 3,
        teamName: 'QA Team',
        status: 'in-progress',
        priority: 'low',
        deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        createdBy: 'admin@teamflow.com',
        tags: ['testing', 'quality', 'backend']
      }
    ];
    
    const savedTasks = localStorage.getItem('teamflow_tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      setTasks(mockTasks);
      localStorage.setItem('teamflow_tasks', JSON.stringify(mockTasks));
    }
  }, []);

  const saveTasks = (updatedTasks) => {
    setTasks(updatedTasks);
    localStorage.setItem('teamflow_tasks', JSON.stringify(updatedTasks));
  };

  const createTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: taskData.tags || []
    };
    
    const updatedTasks = [...tasks, newTask];
    saveTasks(updatedTasks);
    return newTask;
  };

  const updateTask = (taskId, updates) => {
    const updatedTasks = tasks.map(task => 
      task.id === taskId 
        ? { ...task, ...updates, updatedAt: new Date().toISOString() }
        : task
    );
    saveTasks(updatedTasks);
    return updatedTasks.find(task => task.id === taskId);
  };

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    saveTasks(updatedTasks);
  };

  const getTasksByTeam = (teamId) => {
    return tasks.filter(task => task.teamId === teamId);
  };

  const getTasksByUser = (userEmail) => {
    return tasks.filter(task => task.assignedTo === userEmail);
  };

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const getTaskStats = () => {
    const stats = {
      total: tasks.length,
      pending: tasks.filter(t => t.status === 'pending').length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      completed: tasks.filter(t => t.status === 'completed').length,
      cancelled: tasks.filter(t => t.status === 'cancelled').length,
      overdue: tasks.filter(t => new Date(t.deadline) < new Date() && t.status !== 'completed').length,
      highPriority: tasks.filter(t => t.priority === 'high' || t.priority === 'urgent').length
    };
    return stats;
  };

  const value = {
    tasks,
    createTask,
    updateTask,
    deleteTask,
    getTasksByTeam,
    getTasksByUser,
    getTasksByStatus,
    getTaskStats
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};