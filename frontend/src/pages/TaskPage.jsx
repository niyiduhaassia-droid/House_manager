import axios from "axios";
import { useState, useEffect } from "react";

export default function TaskPage() {
  const [addTask, setAddTask] = useState({ title: '', completed: false });
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/tasks');
      setTasks(res.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!addTask.title.trim()) return;
    try {
      await axios.post('http://localhost:5000/tasks', addTask);
      setAddTask({ ...addTask, title: '' });
      fetchTasks();
    } catch (error) {
      console.error('Error adding task:', error);
      alert('Failed to add task');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task');
    }
  };

  const handleToggleComplete = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/tasks/${id}/toggle`);
      fetchTasks();
    } catch (error) {
      console.error('Error toggling task:', error);
      alert('Failed to update task');
    }
  };

  const startEditing = (task) => {
    setEditingTask(task._id);
    setEditTitle(task.title);
  };

  const cancelEditing = () => {
    setEditingTask(null);
    setEditTitle('');
  };

  const saveEdit = async (id) => {
    if (!editTitle.trim()) return;
    try {
      await axios.put(`http://localhost:5000/tasks/${id}`, { title: editTitle });
      setEditingTask(null);
      setEditTitle('');
      fetchTasks();
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task');
    }
  };

  const pendingCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">House Tasks</h1>
      <p className="text-gray-600 mb-6">Manage your daily house construction and maintenance tasks.</p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-700">{tasks.length}</div>
          <div className="text-sm text-blue-600">Total Tasks</div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-amber-700">{pendingCount}</div>
          <div className="text-sm text-amber-600">Pending</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-green-700">{completedCount}</div>
          <div className="text-sm text-green-600">Completed</div>
        </div>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} className="bg-white shadow-md rounded-2xl p-6 mb-8 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Add New Task</h2>
        <div className="flex gap-3">
          <input
            type="text"
            name="title"
            value={addTask.title}
            placeholder="Enter task title..."
            onChange={(e) => setAddTask({ ...addTask, title: e.target.value })}
            className="flex-1 border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-xl font-medium transition-colors"
          >
            Add Task
          </button>
        </div>
      </form>

      {/* Tasks Table */}
      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Task Name</th>
                <th className="p-4 font-semibold">Created</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tasks.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-500">
                    No tasks yet. Add your first task above!
                  </td>
                </tr>
              )}
              {tasks.map((task) => (
                <tr key={task._id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <button
                      onClick={() => handleToggleComplete(task._id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        task.completed
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                      }`}
                    >
                      {task.completed ? 'Completed' : 'Pending'}
                    </button>
                  </td>
                  <td className="p-4">
                    {editingTask === task._id ? (
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit(task._id);
                          if (e.key === 'Escape') cancelEditing();
                        }}
                      />
                    ) : (
                      <span className={task.completed ? 'line-through text-gray-400' : 'text-gray-800'}>
                        {task.title}
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-sm text-gray-500">
                    {task.createdAt ? new Date(task.createdAt).toLocaleDateString() : '-'}
                  </td>
                  <td className="p-4 text-right">
                    {editingTask === task._id ? (
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => saveEdit(task._id)}
                          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEditing}
                          className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => startEditing(task)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(task._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

