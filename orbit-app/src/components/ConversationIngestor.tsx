"use client";

import { useState } from 'react';
import { useOrbitStore } from '@/store/orbitStore';
import { Send, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ConversationIngestor() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const ingestParsedData = useOrbitStore((state) => state.ingestParsedData);

  const handleProcess = async () => {
    if (!text.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch('/api/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        ingestParsedData(
          data.intents || [],
          data.tasks.map((t: any) => ({ ...t, status: 'todo' })) || [],
          data.decisions.map((d: any) => ({ ...d, createdAt: new Date().toISOString() })) || []
        );
        setText('');
      } else {
        alert("Error parsing: " + data.error);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to process conversation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border p-4 rounded-xl shadow-lg flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <Send className="w-5 h-5 text-zinc-400" />
        Ingest Conversation
      </h2>
      <textarea 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste a Slack message, meeting notes, or conversation here..."
        className="bg-input border border-border rounded-md p-3 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-ring resize-none"
      />
      <div className="flex justify-end">
        <button 
          onClick={handleProcess}
          disabled={loading || !text.trim()}
          className="bg-foreground text-background px-6 py-2 rounded-md font-medium hover:bg-zinc-200 transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {loading ? 'Processing...' : 'Process with Orbit'}
        </button>
      </div>
    </motion.div>
  );
}
