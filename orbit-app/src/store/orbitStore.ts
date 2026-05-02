import { create } from 'zustand';

export type TaskStatus = 'todo' | 'doing' | 'done';

export interface Task {
  id: string;
  title: string;
  intentId: string;
  assignee: string;
  status: TaskStatus;
  deadline?: string;
}

export interface Intent {
  id: string;
  title: string;
  progress: number; // 0 to 100
}

export interface Decision {
  id: string;
  content: string;
  createdAt: string;
}

interface OrbitState {
  intents: Intent[];
  tasks: Task[];
  decisions: Decision[];
  
  // Actions
  addIntent: (intent: Intent) => void;
  addTask: (task: Task) => void;
  addDecision: (decision: Decision) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
  
  // Batch Actions for NLP pipeline
  ingestParsedData: (intents: Intent[], tasks: Task[], decisions: Decision[]) => void;
}

export const useOrbitStore = create<OrbitState>((set) => ({
  intents: [
    { id: 'intent-1', title: 'Launch Landing Page', progress: 30 },
  ],
  tasks: [
    { id: 'task-1', title: 'Design hero section', intentId: 'intent-1', assignee: '@john', status: 'done', deadline: '2026-05-05' },
    { id: 'task-2', title: 'Code landing page', intentId: 'intent-1', assignee: '@sarah', status: 'todo', deadline: '2026-05-07' },
  ],
  decisions: [
    { id: 'dec-1', content: 'We are using Next.js App Router for this build.', createdAt: new Date().toISOString() },
  ],

  addIntent: (intent) => set((state) => ({ intents: [...state.intents, intent] })),
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  addDecision: (decision) => set((state) => ({ decisions: [...state.decisions, decision] })),
  updateTaskStatus: (id, status) => set((state) => {
    const newTasks = state.tasks.map(t => t.id === id ? { ...t, status } : t);
    // Recalculate progress for the parent intent
    const task = state.tasks.find(t => t.id === id);
    let newIntents = state.intents;
    if (task) {
      const intentTasks = newTasks.filter(t => t.intentId === task.intentId);
      const doneTasks = intentTasks.filter(t => t.status === 'done').length;
      const progress = intentTasks.length > 0 ? Math.round((doneTasks / intentTasks.length) * 100) : 0;
      newIntents = state.intents.map(i => i.id === task.intentId ? { ...i, progress } : i);
    }
    return { tasks: newTasks, intents: newIntents };
  }),
  
  ingestParsedData: (newIntents, newTasks, newDecisions) => set((state) => ({
    intents: [...state.intents, ...newIntents],
    tasks: [...state.tasks, ...newTasks],
    decisions: [...state.decisions, ...newDecisions]
  }))
}));
