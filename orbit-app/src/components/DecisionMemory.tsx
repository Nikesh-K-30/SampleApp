"use client";

import { useOrbitStore } from '@/store/orbitStore';
import { motion } from 'framer-motion';
import { Lightbulb, Calendar } from 'lucide-react';

export default function DecisionMemory() {
  const decisions = useOrbitStore((state) => state.decisions);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 mb-2">
        <Lightbulb className="w-5 h-5 text-yellow-500" />
        <h2 className="text-xl font-semibold">Decision Memory</h2>
      </div>
      
      {decisions.length === 0 ? (
        <div className="text-center p-12 border border-dashed border-border rounded-xl text-zinc-500">
          No decisions recorded yet.
        </div>
      ) : (
        <div className="grid gap-4">
          {decisions.map((decision, idx) => (
            <motion.div
              key={decision.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card border border-border p-4 rounded-xl flex gap-4"
            >
              <div className="bg-yellow-500/10 p-2 rounded-lg h-fit">
                <Lightbulb className="w-5 h-5 text-yellow-500" />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium">{decision.content}</p>
                <div className="flex items-center gap-1 text-xs text-zinc-500">
                  <Calendar className="w-3 h-3" />
                  {new Date(decision.createdAt).toLocaleString()}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
