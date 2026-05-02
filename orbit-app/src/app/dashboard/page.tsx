"use client";

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import ConversationIngestor from '@/components/ConversationIngestor';
import IntentKanban from '@/components/IntentKanban';
import DecisionMemory from '@/components/DecisionMemory';
import { useOrbitStore } from '@/store/orbitStore';
import { Target, Activity, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const tasks = useOrbitStore(state => state.tasks);
  const intents = useOrbitStore(state => state.intents);
  
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const progress = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  return (
    <div className="flex w-full">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8 min-h-screen overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-8">
          
          <header className="flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight">
              {activeTab === 'dashboard' && 'Coordination Radar'}
              {activeTab === 'intents' && 'Intent Kanban'}
              {activeTab === 'decisions' && 'Decision Memory'}
            </h1>
          </header>

          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Metrics Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
                  <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400"><Activity className="w-6 h-6" /></div>
                  <div>
                    <p className="text-sm text-zinc-400">Total Progress</p>
                    <p className="text-2xl font-bold">{progress}%</p>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
                  <div className="p-3 bg-green-500/10 rounded-lg text-green-400"><CheckCircle2 className="w-6 h-6" /></div>
                  <div>
                    <p className="text-sm text-zinc-400">Tasks Completed</p>
                    <p className="text-2xl font-bold">{completedTasks} / {tasks.length}</p>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
                  <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400"><Target className="w-6 h-6" /></div>
                  <div>
                    <p className="text-sm text-zinc-400">Active Intents</p>
                    <p className="text-2xl font-bold">{intents.length}</p>
                  </div>
                </motion.div>
              </div>

              {/* Ingestor */}
              <ConversationIngestor />
              
              {/* Preview of Intents */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Recent Intents</h2>
                  <button onClick={() => setActiveTab('intents')} className="text-indigo-400 text-sm font-medium hover:underline">View All</button>
                </div>
                <IntentKanban />
              </div>
            </div>
          )}

          {activeTab === 'intents' && (
            <div className="space-y-6">
              <IntentKanban />
            </div>
          )}

          {activeTab === 'decisions' && (
            <div className="space-y-6">
              <DecisionMemory />
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
