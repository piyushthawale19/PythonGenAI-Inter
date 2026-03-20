'use client';
import React, { useState } from 'react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { useStore } from '../store';
import { useBroadcast } from '../hooks/useNews';
import { Mail, Linkedin, MessageCircle } from 'lucide-react';

export const BroadcastModal = () => {
  const { broadcastModalOpen, selectedForBroadcast, closeBroadcastModal } = useStore();
  const { mutate: broadcast, isPending } = useBroadcast();
  const [method, setMethod] = useState<'email' | 'linkedin' | 'whatsapp'>('email');

  if (!selectedForBroadcast) return null;

  const handleBroadcast = () => {
    broadcast(
      { platform: method, news_item_id: Number(selectedForBroadcast.id) },
      {
        onSuccess: () => {
          closeBroadcastModal();
        }
      }
    );
  };


  const getPreviewText = () => {
    switch(method) {
      case 'linkedin':
        return `Exciting AI development: ${selectedForBroadcast.title}.\n\n${selectedForBroadcast.summary}\n\nRead more: ${selectedForBroadcast.url}\n\n#AI #TechNews`;
      case 'whatsapp':
        return `📰 *${selectedForBroadcast.title}*\n${selectedForBroadcast.summary}\n🔗 ${selectedForBroadcast.url}`;
      case 'email':
      default:
        return `Subject: AI News Update: ${selectedForBroadcast.title}\n\nHi,\n\nI thought this might be interesting: \n\n${selectedForBroadcast.summary}\n\nUrl: ${selectedForBroadcast.url}`;
    }
  };

  return (
    <Modal
      isOpen={broadcastModalOpen}
      onClose={closeBroadcastModal}
      title="Broadcast Article"
    >
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Available Platforms</label>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setMethod('email')}
              className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-colors ${method === 'email' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:border-indigo-200'}`}
            >
              <Mail className="w-6 h-6 mb-2" />
              <span className="text-xs font-medium">Email</span>
            </button>
            <button
              onClick={() => setMethod('linkedin')}
              className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-colors ${method === 'linkedin' ? 'border-[#0077b5] bg-blue-50 text-[#0077b5]' : 'border-gray-200 hover:border-[#0077b5]/50'}`}
            >
              <Linkedin className="w-6 h-6 mb-2" />
              <span className="text-xs font-medium">LinkedIn</span>
            </button>
            <button
              onClick={() => setMethod('whatsapp')}
              className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-colors ${method === 'whatsapp' ? 'border-[#25D366] bg-green-50 text-[#25D366]' : 'border-gray-200 hover:border-[#25D366]/50'}`}
            >
              <MessageCircle className="w-6 h-6 mb-2" />
              <span className="text-xs font-medium">WhatsApp</span>
            </button>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-2 block">Message Preview</label>
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-700 whitespace-pre-wrap">
            {getPreviewText()}
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-8">
          <Button variant="ghost" onClick={closeBroadcastModal} disabled={isPending}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleBroadcast} isLoading={isPending}>
            Confirm Broadcast
          </Button>
        </div>
      </div>
    </Modal>
  );
};
