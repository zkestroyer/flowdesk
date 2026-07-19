import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasks } from '../context/TaskContext';
import { Plus, MoreVertical, Calendar, Tag, Search } from 'lucide-react';
import { format } from 'date-fns';
import { DndContext, closestCorners, KeyboardSensor, PointerSensor, useSensor, useSensors, DragOverlay } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function TaskCard({ task, active }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const priorityColor = task.priority === 'High' ? 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400' : 
                        task.priority === 'Medium' ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' : 
                        'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400';

  return (
    <motion.div 
      layout
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`bg-bento-light dark:bg-bento-dark p-5 rounded-bento-sm shadow-sm border border-black/5 dark:border-white/5 cursor-grab active:cursor-grabbing mb-4 ${active ? 'ring-2 ring-primary shadow-2xl scale-[1.05] rotate-2' : ''}`}
    >
      <div className="flex justify-between items-start mb-3">
        <span className={`px-3 py-1 text-xs font-bold tracking-wide uppercase rounded-full ${priorityColor}`}>
          {task.priority}
        </span>
        <button className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" onClick={(e) => e.stopPropagation()}>
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
      <h4 className="font-bold text-lg leading-tight mb-2">{task.title}</h4>
      <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 line-clamp-2 mb-5">{task.description}</p>
      
      <div className="flex items-center justify-between text-xs font-semibold text-neutral-400 pt-4 border-t border-neutral-100 dark:border-neutral-800">
        <div className="flex items-center space-x-1.5">
          <Tag className="w-3.5 h-3.5" />
          <span>{task.category}</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>{task.dueDate ? format(new Date(task.dueDate), 'MMM d') : 'No date'}</span>
        </div>
      </div>
    </motion.div>
  );
}

function Column({ id, title, tasks }) {
  return (
    <div className="bg-neutral-100/50 dark:bg-neutral-900/50 rounded-bento p-5 w-full md:w-80 flex-shrink-0 flex flex-col h-full border border-black/5 dark:border-white/5">
      <div className="flex justify-between items-center mb-6 px-2">
        <h3 className="font-bold text-lg flex items-center space-x-3">
          <span>{title}</span>
          <span className="bg-black text-white dark:bg-white dark:text-black text-xs py-1 px-2.5 rounded-full font-bold">
            {tasks.length}
          </span>
        </h3>
        <button className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors">
          <Plus className="w-5 h-5" />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto min-h-[150px] scrollbar-hide">
        <SortableContext items={tasks.map(t => t.id)}>
          <AnimatePresence>
            {tasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </AnimatePresence>
        </SortableContext>
      </div>
    </div>
  );
}

export default function Tasks() {
  const { state, moveTask, addTask } = useTasks();
  const [activeId, setActiveId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'Medium', category: 'Personal', status: 'Todo' });

  const tasks = state.tasks || [];
  
  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    task.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns = [
    { id: 'Todo', title: 'To Do' },
    { id: 'In Progress', title: 'In progress' },
    { id: 'Review', title: 'Review' },
    { id: 'Completed', title: 'Completed' },
  ];

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    setActiveId(null);
    const { active, over } = event;
    
    if (!over) return;

    const activeTask = tasks.find(t => t.id === active.id);
    const overTask = tasks.find(t => t.id === over.id);
    const overColumnId = overTask ? overTask.status : over.id;

    if (activeTask && overColumnId && activeTask.status !== overColumnId) {
      moveTask(active.id, overColumnId);
    }
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    addTask(newTask);
    setIsModalOpen(false);
    setNewTask({ title: '', description: '', priority: 'Medium', category: 'Personal', status: 'Todo' });
  };

  const activeTask = activeId ? tasks.find(t => t.id === activeId) : null;

  return (
    <div className="h-full flex flex-col space-y-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end">
        <div className="mb-6 sm:mb-0">
          <h2 className="text-5xl font-bold tracking-tighter mb-2">Tasks</h2>
          <p className="text-neutral-400 font-medium text-lg">Organize your workflow.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-11 shadow-bento dark:shadow-none"
            />
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="btn-primary flex items-center justify-center space-x-2 w-full sm:w-auto"
          >
            <Plus className="w-5 h-5" /> <span className="text-lg">New Task</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden pb-4">
        <DndContext 
          sensors={sensors} 
          collisionDetection={closestCorners} 
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex space-x-6 h-full items-start w-max px-1">
            {columns.map(col => (
              <SortableContext key={col.id} id={col.id} items={filteredTasks.filter(t => t.status === col.id).map(t => t.id)}>
                <Column 
                  id={col.id} 
                  title={col.title} 
                  tasks={filteredTasks.filter(t => t.status === col.id)} 
                />
              </SortableContext>
            ))}
          </div>
          
          <DragOverlay>
            {activeTask ? <TaskCard task={activeTask} active /> : null}
          </DragOverlay>
        </DndContext>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-bento-light dark:bg-bento-dark rounded-bento shadow-bento-dark border border-black/10 dark:border-white/10 w-full max-w-lg overflow-hidden"
            >
              <div className="px-8 py-6 border-b border-neutral-100 dark:border-neutral-800 flex justify-between items-center">
                <h3 className="text-2xl font-bold tracking-tight">New Task</h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                  <Plus className="w-6 h-6 rotate-45" />
                </button>
              </div>
              <form onSubmit={handleAddTask} className="p-8 space-y-6">
                <div>
                  <label className="block font-semibold mb-2">Title</label>
                  <input 
                    autoFocus
                    required
                    type="text" 
                    value={newTask.title}
                    onChange={e => setNewTask({...newTask, title: e.target.value})}
                    className="input-field border border-neutral-200 dark:border-neutral-800" 
                    placeholder="E.g., Update marketing copy"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Description</label>
                  <textarea 
                    rows="3"
                    value={newTask.description}
                    onChange={e => setNewTask({...newTask, description: e.target.value})}
                    className="input-field border border-neutral-200 dark:border-neutral-800 resize-none" 
                    placeholder="Add details..."
                  ></textarea>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block font-semibold mb-2">Priority</label>
                    <select 
                      value={newTask.priority}
                      onChange={e => setNewTask({...newTask, priority: e.target.value})}
                      className="input-field border border-neutral-200 dark:border-neutral-800"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-2">Category</label>
                    <select 
                      value={newTask.category}
                      onChange={e => setNewTask({...newTask, category: e.target.value})}
                      className="input-field border border-neutral-200 dark:border-neutral-800"
                    >
                      {state.categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  </div>
                </div>
                <div className="pt-6 flex justify-end space-x-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Cancel</button>
                  <button type="submit" className="btn-primary">Create</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
