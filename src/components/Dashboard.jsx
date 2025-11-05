import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { setTasks, setFilter } from '../store/tasksSlice';
import { Button } from './ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import { Plus, LogOut, Filter, CheckCircle, Circle, List } from 'lucide-react';
import { useToast } from './ui/Toast';

const Dashboard = () => {
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const { user } = useSelector((state) => state.auth);
  const { tasks, filter } = useSelector((state) => state.tasks);

  // Load initial tasks from mock API
  useEffect(() => {
    const loadInitialTasks = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
        const apiTasks = await response.json();
        
        // Transform API tasks to our format
        const transformedTasks = apiTasks.map(task => ({
          id: `api-${task.id}`,
          title: task.title,
          description: 'Task from API',
          priority: 'medium',
          completed: task.completed,
          createdAt: new Date().toISOString(),
        }));

        // Only load API tasks if we don't have any tasks yet
        if (tasks.length === 0) {
          dispatch(setTasks(transformedTasks));
        }
      } catch (error) {
        console.error('Failed to load initial tasks:', error);
        showToast('Failed to load initial tasks', 'error');
      }
    };

    loadInitialTasks();
  }, [dispatch, tasks.length, showToast]);

  const handleLogout = () => {
    dispatch(logout());
    showToast('Logged out successfully', 'success');
    navigate('/login');
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsTaskFormOpen(true);
  };

  const handleCloseTaskForm = () => {
    setIsTaskFormOpen(false);
    setEditingTask(null);
  };

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'completed':
        return task.completed;
      case 'pending':
        return !task.completed;
      default:
        return true;
    }
  });

  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
  };

  const filterButtons = [
    { key: 'all', label: 'All', icon: List, count: taskStats.total },
    { key: 'pending', label: 'Pending', icon: Circle, count: taskStats.pending },
    { key: 'completed', label: 'Completed', icon: CheckCircle, count: taskStats.completed },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Task Manager</h1>
              <p className="text-gray-600">Welcome back, {user?.name}!</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setIsTaskFormOpen(true)}
                className="flex items-center gap-2"
              >
                <Plus size={16} />
                Add Task
              </Button>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="flex items-center gap-2"
              >
                <LogOut size={16} />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Tasks</p>
                  <p className="text-3xl font-bold text-gray-900">{taskStats.total}</p>
                </div>
                <List className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-3xl font-bold text-orange-600">{taskStats.pending}</p>
                </div>
                <Circle className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-3xl font-bold text-green-600">{taskStats.completed}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2 mb-6">
          <Filter className="h-5 w-5 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Filter:</span>
          {filterButtons.map(({ key, label, icon: Icon, count }) => (
            <Button
              key={key}
              variant={filter === key ? 'default' : 'outline'}
              size="sm"
              onClick={() => dispatch(setFilter(key))}
              className="flex items-center gap-2"
            >
              <Icon size={14} />
              {label} ({count})
            </Button>
          ))}
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onEdit={handleEditTask}
              />
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <List size={48} className="mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {filter === 'all' ? 'No tasks yet' : `No ${filter} tasks`}
                </h3>
                <p className="text-gray-600 mb-4">
                  {filter === 'all' 
                    ? 'Get started by adding your first task!' 
                    : `You don't have any ${filter} tasks right now.`
                  }
                </p>
                {filter === 'all' && (
                  <Button onClick={() => setIsTaskFormOpen(true)}>
                    <Plus size={16} className="mr-2" />
                    Add Your First Task
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Task Form Modal */}
      <TaskForm
        open={isTaskFormOpen}
        onOpenChange={handleCloseTaskForm}
        task={editingTask}
      />
    </div>
  );
};

export default Dashboard;
