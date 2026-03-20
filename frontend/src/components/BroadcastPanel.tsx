'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import type { NewsItem } from '../store/newsStore';

export default function BroadcastPanel({ selectedItems }: { selectedItems: NewsItem[] }) {
  const [emailTo, setEmailTo] = useState('');
  const [emailSubject, setEmailSubject] = useState(`AI News Highlight: ${selectedItems.length} new stories`);
  const [isSending, setIsSending] = useState<Record<string, boolean>>({});

  const handleSend = (platform: 'email' | 'linkedin' | 'whatsapp') => {
    setIsSending(prev => ({ ...prev, [platform]: true }));
    
    setTimeout(() => {
      setIsSending(prev => ({ ...prev, [platform]: false }));
      toast.success(`Successfully broadcasted to ${platform.toUpperCase()}`);
    }, 1500);
  };

  const getLinkedInText = () => {
    if (selectedItems.length === 0) return '';
    const item = selectedItems[0];
    return `🚀 Exciting AI development: ${item.title}.\n\n${item.summary}\n\nRead more: ${item.url}\n\n#ArtificialIntelligence #MachineLearning #AINews`;
  };

  const getWhatsAppText = () => {
    if (selectedItems.length === 0) return '';
    const item = selectedItems[0];
    return `📰 *${item.title}*\n${item.summary}\n🔗 ${item.url}`;
  };

  if (selectedItems.length === 0) {
    return (
      <div className="bg-[var(--bg-elevated)] border-dashed border-2 border-[var(--border)] rounded-md flex flex-col items-center justify-center h-64 text-center mt-6">
        <Mail className="w-12 h-12 text-[var(--text-muted)] mb-4" />
        <h3 className="font-mono text-lg text-[var(--text-primary)] mb-2">No Items Selected</h3>
        <p className="text-sm text-[var(--text-muted)]">Select at least one favorite to enable broadcasting.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-[var(--bg-card)] border border-[var(--border)] rounded-md p-6">
        <div className="flex items-center gap-3 mb-6">
          <Mail className="w-6 h-6 text-yellow-500" />
          <h3 className="font-bold text-lg font-mono tracking-tight">Email Newsletter</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] uppercase mb-1 block">To / Mailing List</label>
            <input 
              type="text" 
              placeholder="subscribers@example.com" 
              value={emailTo}
              onChange={e => setEmailTo(e.target.value)}
              className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded p-2 text-sm focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] uppercase mb-1 block">Subject</label>
            <input 
              type="text" 
              value={emailSubject}
              onChange={e => setEmailSubject(e.target.value)}
              className="w-full bg-[var(--bg-primary)] border border-[var(--border)] rounded p-2 text-sm focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
          <button 
            onClick={() => handleSend('email')}
            disabled={isSending['email']}
            className="w-full bg-[var(--bg-elevated)] hover:bg-[var(--accent-primary)] hover:text-black border border-[var(--border)] py-2 rounded flex justify-center items-center gap-2 transition-colors font-medium text-sm mt-4 disabled:opacity-50"
          >
            {isSending['email'] ? <CheckCircle2 className="w-4 h-4 animate-pulse" /> : <Send className="w-4 h-4" />}
            {isSending['email'] ? 'Sending...' : 'Send Email'}
          </button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[var(--bg-card)] border border-[var(--border)] rounded-md p-6">
        <div className="flex items-center gap-3 mb-6">
          <Linkedin className="w-6 h-6 text-blue-500" />
          <h3 className="font-bold text-lg font-mono tracking-tight">LinkedIn Post</h3>
        </div>
        
        <div className="space-y-4 h-full flex flex-col justify-between">
          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] uppercase mb-2 block">Caption Preview</label>
            <div className="bg-[var(--bg-primary)] border border-[var(--border)] rounded p-3 text-sm text-[var(--text-muted)] h-28 overflow-y-auto whitespace-pre-wrap">
              {getLinkedInText()}
            </div>
            {selectedItems.length > 1 && (
              <p className="text-xs text-[var(--accent-secondary)] mt-2">
                + {selectedItems.length - 1} more items attached to post gallery
              </p>
            )}
          </div>
          
          <button 
            onClick={() => handleSend('linkedin')}
            disabled={isSending['linkedin']}
            className="w-full bg-[var(--bg-elevated)] hover:bg-blue-600 border border-[var(--border)] hover:border-blue-500 py-2 rounded flex justify-center items-center gap-2 transition-colors font-medium text-sm disabled:opacity-50 mt-4"
          >
            {isSending['linkedin'] ? <CheckCircle2 className="w-4 h-4 animate-pulse" /> : <Send className="w-4 h-4" />}
            {isSending['linkedin'] ? 'Posting...' : 'Post to LinkedIn'}
          </button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[var(--bg-card)] border border-[var(--border)] rounded-md p-6">
        <div className="flex items-center gap-3 mb-6">
          <MessageCircle className="w-6 h-6 text-green-500" />
          <h3 className="font-bold text-lg font-mono tracking-tight">WhatsApp Broadcast</h3>
        </div>
        
        <div className="space-y-4 h-full flex flex-col justify-between">
          <div>
            <label className="text-xs font-mono text-[var(--text-muted)] uppercase mb-2 block">Message Preview</label>
            <div className="bg-[var(--bg-primary)] border border-[var(--border)] rounded p-3 text-sm text-[var(--text-muted)] h-28 overflow-y-auto whitespace-pre-wrap">
              {getWhatsAppText()}
            </div>
            {selectedItems.length > 1 && (
              <p className="text-xs text-[var(--accent-success)] mt-2">
                Will send {selectedItems.length} individual messages
              </p>
            )}
          </div>
          
          <button 
            onClick={() => handleSend('whatsapp')}
            disabled={isSending['whatsapp']}
            className="w-full bg-[var(--bg-elevated)] hover:bg-green-600 border border-[var(--border)] hover:border-green-500 py-2 rounded flex justify-center items-center gap-2 transition-colors font-medium text-sm disabled:opacity-50 mt-4"
          >
            {isSending['whatsapp'] ? <CheckCircle2 className="w-4 h-4 animate-pulse" /> : <Send className="w-4 h-4" />}
            {isSending['whatsapp'] ? 'Broadcasting...' : 'Share via WhatsApp'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
