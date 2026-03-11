'use client';

import React, { useState } from 'react';
import { X, Link as LinkIcon, Tag, MessageSquare } from 'lucide-react';

interface AddCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: { url: string; tags: string[]; memo: string }) => void;
}

const AddCardModal: React.FC<AddCardModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [url, setUrl] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [memo, setMemo] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagInput.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
    onAdd({ url, tags, memo });
    setUrl('');
    setTagInput('');
    setMemo('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity duration-300">
      <div className="w-full max-w-md scale-100 transform rounded-2xl bg-white p-8 shadow-2xl transition-all duration-300 ease-out animate-in fade-in zoom-in-95">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">새 자료 추가</h2>
          <button 
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <LinkIcon size={16} className="text-indigo-500" />
              자료 URL
            </label>
            <input
              type="url"
              required
              placeholder="https://..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <Tag size={16} className="text-rose-500" />
              태그 (쉼표로 구분)
            </label>
            <input
              type="text"
              placeholder="도쿄, 맛집, 카페"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 transition-all focus:border-rose-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <MessageSquare size={16} className="text-amber-500" />
              메모
            </label>
            <textarea
              placeholder="여기는 꼭 오픈런 해야 함!"
              rows={3}
              className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 transition-all focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-200"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="mt-4 w-full rounded-xl bg-gray-900 py-4 font-bold text-white shadow-lg transition-all hover:bg-gray-800 hover:shadow-gray-200 active:scale-[0.98]"
          >
            저장하기
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCardModal;
