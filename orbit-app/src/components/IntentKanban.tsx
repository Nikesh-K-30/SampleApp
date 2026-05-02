"use client";

import { useOrbitStore, TaskStatus } from '@/store/orbitStore';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, ArrowRightCircle, Target } from 'lucide-react';

const StatusIcon = ({ status }: { status: TaskStatus }) => {
  switch (status) {
    case 'todo': return <Circle className="w-4 h-4 text-zinc-500" />;
    case 'doing': return <ArrowRightCircle className="w-4 h-4 text-blue-500" />;
    case 'done': return <CheckCircle2 className="w-4 h-4 text-green-500" />;
  }
};

export default function IntentKanban() {
  const intents = useOrbitStore((state) => state.intents);
  const tasks = useOrbitStore((state) => state.tasks);
  const updateTaskStatus = useOrbitStore((state) => state.updateTaskStatus);

  const cycleStatus = (id: string, current: TaskStatus) => {
    const nextStatus = current === 'todo' ? 'doing' : current === 'doing' ? 'done' : 'todo';
    updateTaskStatus(id, nextStatus);
  };

  return (
    <div className="flex flex-col gap-6">
      {intents.map((intent, idx) => {
        const intentTasks = tasks.filter(t => t.intentId === intent.id);
        
        return (
          <motion.div 
            key={intent.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-card border border-border rounded-xl shadow-lg overflow-hidden"
          >
            <div className="bg-zinc-900 border-b border-border p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-indigo-400" />
                <h3 className="font-semibold text-lg">{intent.title}</h3>
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <span>Progress</span>
                <div className="w-24 h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 transition-all duration-500" 
                    style={{ width: `${intent.progress}%` }} 
                  />
                </div>
                <span>{intent.progress}%</span>
              </div>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {intentTasks.map(task => (
                <div 
                  key={task.id} 
                  className="bg-zinc-900 border border-border p-3 rounded-lg flex flex-col gap-3 hover:border-zinc-700 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-medium text-sm leading-tight">{task.title}</span>
                    <button 
                      onClick={() => cycleStatus(task.id, task.status)}
                      className="mt-0.5 hover:scale-110 transition-transform"
                    >
                      <StatusIcon status={task.status} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-xs mt-auto">
                    <span className="bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded-md">
                      {task.assignee}
                    </span>
                    {task.deadline && (
                      <span className="text-zinc-500">{task.deadline}</span>
                    )}
                  </div>
                </div>
              ))}
              {intentTasks.length === 0 && (
                <p className="text-sm text-zinc-500 col-span-full">No tasks generated for this intent.</p>
              )}
            </div>
          </motion.div>
        );
      })}
      
      {intents.length === 0 && (
        <div className="text-center p-12 border border-dashed border-border rounded-xl text-zinc-500">
          No active intents. Ingest a conversation to get started.
        </div>
      )}
    </div>
  );
}
