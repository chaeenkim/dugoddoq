'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import TravelCard from '@/components/TravelCard';
import AddCardModal from '@/components/AddCardModal';
import { useTravelData } from '@/hooks/useTravelData';
import { Plus } from 'lucide-react';

export default function Home() {
  const { items, addItem, deleteItem, isLoading } = useTravelData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = Array.from(new Set(items.flatMap(item => item.tags)));

  const filteredItems = selectedTag
    ? items.filter(item => item.tags.includes(selectedTag))
    : items;

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <Header onAddClick={() => setIsModalOpen(true)} />

      {/* Tag Filters */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setSelectedTag(null)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${
              selectedTag === null
                ? 'bg-gray-900 text-white shadow-md'
                : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            전체
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-all ${
                selectedTag === tag
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="mx-auto max-w-7xl px-6">
        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
          </div>
        ) : filteredItems.length > 0 ? (
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
            {filteredItems.map(item => (
              <TravelCard
                key={item.id}
                id={item.id}
                thumbnail={item.thumbnail}
                title={item.title}
                tags={item.tags}
                memo={item.memo}
                url={item.url}
                onDelete={deleteItem}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 rounded-full bg-gray-100 p-6 text-gray-400">
              <Plus size={48} />
            </div>
            <h3 className="text-xl font-bold text-gray-800">아직 저장된 자료가 없어요</h3>
            <p className="mt-2 text-gray-500">
              &apos;새 자료 추가&apos; 버튼을 눌러 여행 정보를 수집해보세요!
            </p>
          </div>
        )}
      </div>

      <AddCardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addItem}
      />
    </main>
  );
}
