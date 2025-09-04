import React, { useState } from 'react';
import { Plus, Check, Edit3, Trash2, Calendar, Clock, List } from 'lucide-react';

const TodoApp = () => {
  const [lists, setLists] = useState([
    { id: 1, name: 'Personal', color: '#3B82F6' },
    { id: 2, name: 'Work', color: '#EF4444' },
    { id: 3, name: 'Shopping', color: '#10B981' }
  ]);
  
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Complete project proposal', listId: 2, completed: false, dueDate: '2024-12-15', dueTime: '14:30' },
    { id: 2, text: 'Buy groceries', listId: 3, completed: false, dueDate: '2024-12-14', dueTime: '10:00' },
    { id: 3, text: 'Call dentist', listId: 1, completed: true, dueDate: '', dueTime: '' }
  ]);
  
  const [activeListId, setActiveListId] = useState(1);
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [editText, setEditText] = useState('');
  const [newListName, setNewListName] = useState('');
  const [showNewListForm, setShowNewListForm] = useState(false);

  const activeList = lists.find(list => list.id === activeListId);
  const activeTasks = tasks.filter(task => task.listId === activeListId);
  const completedCount = activeTasks.filter(task => task.completed).length;

  const addTask = () => {
    if (newTaskText.trim()) {
      const newTask = {
        id: Date.now(),
        text: newTaskText,
        listId: activeListId,
        completed: false,
        dueDate: newTaskDate,
        dueTime: newTaskTime
      };
      setTasks([...tasks, newTask]);
      setNewTaskText('');
      setNewTaskDate('');
      setNewTaskTime('');
    }
  };

  const addList = () => {
    if (newListName.trim()) {
      const colors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];
      const newList = {
        id: Date.now(),
        name: newListName,
        color: colors[lists.length % colors.length]
      };
      setLists([...lists, newList]);
      setNewListName('');
      setShowNewListForm(false);
    }
  };

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const startEditing = (task) => {
    setEditingTask(task.id);
    setEditText(task.text);
  };

  const saveEdit = () => {
    setTasks(tasks.map(task =>
      task.id === editingTask ? { ...task, text: editText } : task
    ));
    setEditingTask(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setEditText('');
  };

  const formatDueDate = (date, time) => {
    if (!date) return '';
    const dateObj = new Date(date);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    
    let dateStr = '';
    if (dateObj.toDateString() === today.toDateString()) {
      dateStr = 'Today';
    } else if (dateObj.toDateString() === tomorrow.toDateString()) {
      dateStr = 'Tomorrow';
    } else {
      dateStr = dateObj.toLocaleDateString();
    }
    
    return time ? `${dateStr} at ${time}` : dateStr;
  };

  const isOverdue = (date, time) => {
    if (!date) return false;
    const now = new Date();
    const dueDateTime = new Date(`${date}T${time || '23:59'}`);
    return dueDateTime < now;
  };

  const [theme, setTheme] = useState('light');
  
  const themes = {
    light: {
      bg: 'bg-gray-50',
      sidebar: 'bg-white',
      card: 'bg-white',
      text: 'text-gray-800',
      textSecondary: 'text-gray-500',
      border: 'border-gray-200',
      accent: 'bg-blue-600 hover:bg-blue-700',
      input: 'bg-white border-gray-300'
    },
    dark: {
      bg: 'bg-gray-900',
      sidebar: 'bg-gray-800',
      card: 'bg-gray-800',
      text: 'text-white',
      textSecondary: 'text-gray-400',
      border: 'border-gray-700',
      accent: 'bg-purple-600 hover:bg-purple-700',
      input: 'bg-gray-700 border-gray-600 text-white'
    },
    ocean: {
      bg: 'bg-blue-50',
      sidebar: 'bg-teal-800',
      card: 'bg-white',
      text: 'text-gray-800',
      textSecondary: 'text-teal-600',
      border: 'border-teal-200',
      accent: 'bg-teal-600 hover:bg-teal-700',
      input: 'bg-white border-teal-300'
    },
    sunset: {
      bg: 'bg-orange-50',
      sidebar: 'bg-gradient-to-b from-orange-600 to-red-600',
      card: 'bg-white',
      text: 'text-gray-800',
      textSecondary: 'text-orange-600',
      border: 'border-orange-200',
      accent: 'bg-orange-600 hover:bg-orange-700',
      input: 'bg-white border-orange-300'
    },
    forest: {
      bg: 'bg-green-50',
      sidebar: 'bg-green-800',
      card: 'bg-white',
      text: 'text-gray-800',
      textSecondary: 'text-green-600',
      border: 'border-green-200',
      accent: 'bg-green-600 hover:bg-green-700',
      input: 'bg-white border-green-300'
    }
  };

  const currentTheme = themes[theme];

  return (
    <div className={`flex h-screen ${currentTheme.bg}`}>
      {/* Sidebar */}
      <div className={`w-80 ${currentTheme.sidebar} shadow-lg border-r ${currentTheme.border}`}>
        <div className={`p-6 border-b ${currentTheme.border}`}>
          <div className="flex items-center justify-between mb-4">
            <h1 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : theme === 'ocean' || theme === 'sunset' || theme === 'forest' ? 'text-white' : currentTheme.text}`}>My Tasks</h1>
            
            {/* Theme Selector */}
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className={`px-3 py-1 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 
                theme === 'ocean' || theme === 'sunset' || theme === 'forest' ? 'bg-white/20 border-white/30 text-white' :
                'bg-white border-gray-300'
              }`}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="ocean">Ocean</option>
              <option value="sunset">Sunset</option>
              <option value="forest">Forest</option>
            </select>
          </div>
          
          {/* Add New List */}
          {showNewListForm ? (
            <div className="mb-4">
              <input
                type="text"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                placeholder="List name..."
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${currentTheme.input}`}
                onKeyPress={(e) => e.key === 'Enter' && addList()}
                autoFocus
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={addList}
                  className={`px-3 py-1 text-white rounded text-sm ${currentTheme.accent}`}
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    setShowNewListForm(false);
                    setNewListName('');
                  }}
                  className={`px-3 py-1 rounded text-sm ${
                    theme === 'dark' ? 'bg-gray-600 text-gray-300 hover:bg-gray-500' : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                  }`}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowNewListForm(true)}
              className={`flex items-center gap-2 hover:opacity-80 mb-4 text-sm font-medium ${
                theme === 'dark' ? 'text-purple-400' : 
                theme === 'ocean' || theme === 'sunset' || theme === 'forest' ? 'text-white' :
                'text-blue-600'
              }`}
            >
              <Plus size={16} />
              Add New List
            </button>
          )}
        </div>

        {/* Lists */}
        <div className="p-4">
          {lists.map(list => {
            const listTasks = tasks.filter(task => task.listId === list.id);
            const completedInList = listTasks.filter(task => task.completed).length;
            return (
              <div
                key={list.id}
                onClick={() => setActiveListId(list.id)}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors mb-2 ${
                  activeListId === list.id 
                    ? theme === 'dark' ? 'bg-gray-700 border border-purple-500' :
                      theme === 'ocean' ? 'bg-teal-700 border border-teal-400' :
                      theme === 'sunset' ? 'bg-orange-700 border border-orange-400' :
                      theme === 'forest' ? 'bg-green-700 border border-green-400' :
                      'bg-blue-50 border border-blue-200'
                    : theme === 'dark' ? 'hover:bg-gray-700' : 
                      theme === 'ocean' || theme === 'sunset' || theme === 'forest' ? 'hover:bg-white/10' :
                      'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: list.color }}
                  ></div>
                  <span className={`font-medium ${
                    theme === 'dark' ? 'text-white' : 
                    theme === 'ocean' || theme === 'sunset' || theme === 'forest' ? 'text-white' :
                    'text-gray-800'
                  }`}>{list.name}</span>
                </div>
                <span className={`text-sm ${
                  theme === 'dark' ? 'text-gray-400' : 
                  theme === 'ocean' || theme === 'sunset' || theme === 'forest' ? 'text-white/70' :
                  'text-gray-500'
                }`}>
                  {completedInList}/{listTasks.length}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className={`${currentTheme.card} p-6 border-b ${currentTheme.border}`}>
          <div className="flex items-center gap-3 mb-4">
            <div 
              className="w-6 h-6 rounded-full"
              style={{ backgroundColor: activeList?.color }}
            ></div>
            <h2 className={`text-3xl font-bold ${currentTheme.text}`}>{activeList?.name}</h2>
            <div className={`text-sm ${currentTheme.textSecondary} ml-auto`}>
              {completedCount}/{activeTasks.length} completed
            </div>
          </div>

          {/* Add Task Form */}
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="Add a new task..."
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3 ${currentTheme.input}`}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
            />
            <div className="flex gap-3 mb-3">
              <div className="flex items-center gap-2">
                <Calendar size={16} className={currentTheme.textSecondary} />
                <input
                  type="date"
                  value={newTaskDate}
                  onChange={(e) => setNewTaskDate(e.target.value)}
                  className={`px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${currentTheme.input}`}
                />
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className={currentTheme.textSecondary} />
                <input
                  type="time"
                  value={newTaskTime}
                  onChange={(e) => setNewTaskTime(e.target.value)}
                  className={`px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${currentTheme.input}`}
                />
              </div>
            </div>
            <button
              onClick={addTask}
              className={`flex items-center gap-2 px-4 py-2 text-white rounded-lg transition-colors ${currentTheme.accent}`}
            >
              <Plus size={16} />
              Add Task
            </button>
          </div>
        </div>

        {/* Tasks List */}
        <div className="flex-1 p-6 overflow-y-auto">
          {activeTasks.length === 0 ? (
            <div className="text-center py-12">
              <List size={48} className={`mx-auto mb-4 ${currentTheme.textSecondary}`} />
              <p className={`text-lg ${currentTheme.textSecondary}`}>No tasks yet</p>
              <p className={`${currentTheme.textSecondary} opacity-70`}>Add a task above to get started!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeTasks.map(task => (
                <div
                  key={task.id}
                  className={`p-4 rounded-lg shadow-sm border transition-all ${
                    task.completed ? `opacity-60 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}` : `${currentTheme.card} hover:shadow-md`
                  } ${isOverdue(task.dueDate, task.dueTime) && !task.completed ? 'border-red-200 bg-red-50' : currentTheme.border}`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        task.completed 
                          ? 'bg-green-500 border-green-500' 
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                    >
                      {task.completed && <Check size={12} className="text-white" />}
                    </button>

                    <div className="flex-1">
                      {editingTask === task.id ? (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className={`flex-1 px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${currentTheme.input}`}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') saveEdit();
                              if (e.key === 'Escape') cancelEdit();
                            }}
                            autoFocus
                          />
                          <button
                            onClick={saveEdit}
                            className="px-2 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                          >
                            Save
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="px-2 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <>
                          <p className={`font-medium ${task.completed ? `line-through ${currentTheme.textSecondary}` : currentTheme.text}`}>
                            {task.text}
                          </p>
                          {(task.dueDate || task.dueTime) && (
                            <p className={`text-sm mt-1 ${
                              isOverdue(task.dueDate, task.dueTime) && !task.completed 
                                ? 'text-red-600 font-medium' 
                                : 'text-gray-500'
                            }`}>
                              {isOverdue(task.dueDate, task.dueTime) && !task.completed && '⚠️ '}
                              Due: {formatDueDate(task.dueDate, task.dueTime)}
                            </p>
                          )}
                        </>
                      )}
                    </div>

                    {editingTask !== task.id && (
                      <div className="flex gap-1">
                        <button
                          onClick={() => startEditing(task)}
                          className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoApp;