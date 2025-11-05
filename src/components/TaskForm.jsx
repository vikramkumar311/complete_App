import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask, updateTask } from '../store/tasksSlice';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { Textarea } from './ui/Textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/Dialog';
import { useToast } from './ui/Toast';

const TaskForm = ({ open, onOpenChange, task = null }) => {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [priority, setPriority] = useState(task?.priority || 'medium');
  
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      showToast('Task title is required', 'error');
      return;
    }

    if (task) {
      // Update existing task
      dispatch(updateTask({
        id: task.id,
        title: title.trim(),
        description: description.trim(),
        priority
      }));
      showToast('Task updated successfully!', 'success');
    } else {
      // Add new task
      dispatch(addTask({
        title: title.trim(),
        description: description.trim(),
        priority
      }));
      showToast('Task added successfully!', 'success');
    }

    // Reset form
    setTitle('');
    setDescription('');
    setPriority('medium');
    onOpenChange(false);
  };

  const handleClose = () => {
    setTitle(task?.title || '');
    setDescription(task?.description || '');
    setPriority(task?.priority || 'medium');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={handleClose}>
        <DialogHeader>
          <DialogTitle>
            {task ? 'Edit Task' : 'Add New Task'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
              className="mt-1"
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="priority">Priority</Label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button type="submit">
              {task ? 'Update Task' : 'Add Task'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TaskForm;
