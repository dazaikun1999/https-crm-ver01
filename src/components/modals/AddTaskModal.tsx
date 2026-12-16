import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Plus, CheckSquare } from 'lucide-react';
import { TaskStatus, TaskPriority } from '../../types';

export const AddTaskModal: React.FC = () => {
  const { isAddTaskModalOpen, setIsAddTaskModalOpen, addTask } = useApp();

  const [title, setTitle] = useState<string>('');
  const [type, setType] = useState<'Graphics' | 'Video' | 'R&D' | 'Copywriting' | 'Media Buy'>('Graphics');
  const [priority, setPriority] = useState<TaskPriority>('High');
  const [status, setStatus] = useState<TaskStatus>('To Do');
  const [dueDate, setDueDate] = useState<string>('Sep 20, 2026');
  const [assigneeName, setAssigneeName] = useState<string>('Asaduzzaman Nur');

  if (!isAddTaskModalOpen) return null;

  const teamMembers = [
    { name: 'Asaduzzaman Nur', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
    { name: 'Syed Hasib Zaman', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
    { name: 'Hasib Zaman', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80' },
    { name: 'Erin Parvin', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80' },
    { name: 'Subbir Ahmed', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80' },
    { name: 'Kazi Tasnuba', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Please enter a task title.');
      return;
    }

    const selectedAssignee = teamMembers.find((m) => m.name === assigneeName) || teamMembers[0];

    addTask({
      title: title.trim(),
      type,
      priority,
      status,
      dueDate,
      assignee: selectedAssignee
    });

    setTitle('');
    setIsAddTaskModalOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
      <div className="bg-white rounded-[28px] border border-[#E6E1D6] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95">
        <div className="p-6 pb-4 border-b border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#EAF856] text-black font-bold flex items-center justify-center">
              <CheckSquare className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-title text-xl text-stone-900 font-semibold">
                + Create Retainer Task
              </h2>
              <p className="text-stone-500 text-xs">Assign deliverable to creative squad member.</p>
            </div>
          </div>

          <button
            onClick={() => setIsAddTaskModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block text-stone-600 font-semibold mb-1">
              Task Title / Creative Deliverable *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. YouTube Banner Redesign & Carousel"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs focus:ring-2 focus:ring-stone-400 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Asset Discipline
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs font-semibold focus:ring-2 focus:ring-stone-400 outline-none cursor-pointer"
              >
                <option value="Graphics">Graphics / Static</option>
                <option value="Video">Video / Motion Reel</option>
                <option value="R&D">R&D Audit / Strategy</option>
                <option value="Copywriting">Copywriting</option>
                <option value="Media Buy">Media Buy Setup</option>
              </select>
            </div>

            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Initial Workflow Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs font-semibold focus:ring-2 focus:ring-stone-400 outline-none cursor-pointer"
              >
                <option value="To Do">To Do</option>
                <option value="Doing">Doing</option>
                <option value="In Review">In Review</option>
                <option value="Completed">Completed</option>
                <option value="Incomplete">Incomplete</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Assignee
              </label>
              <select
                value={assigneeName}
                onChange={(e) => setAssigneeName(e.target.value)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs font-semibold focus:ring-2 focus:ring-stone-400 outline-none cursor-pointer"
              >
                {teamMembers.map((m) => (
                  <option key={m.name} value={m.name}>{m.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-stone-600 font-semibold mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs font-semibold focus:ring-2 focus:ring-stone-400 outline-none cursor-pointer"
              >
                <option value="Urgent">Urgent</option>
                <option value="High">High</option>
                <option value="Normal">Normal</option>
                <option value="Medium">Medium</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-stone-600 font-semibold mb-1">
              Target Due Date
            </label>
            <input
              type="text"
              placeholder="e.g. Sep 22, 2026"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 text-xs focus:ring-2 focus:ring-stone-400 outline-none"
            />
          </div>

          <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setIsAddTaskModalOpen(false)}
              className="px-4 py-2 rounded-full border border-stone-200 hover:bg-stone-50 text-stone-600 font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#EAF856] hover:bg-[#d8e645] text-black font-bold shadow-xs transition-colors cursor-pointer"
            >
              Add Task to Retainer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
