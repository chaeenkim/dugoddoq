'use client';

import React from 'react';
import { ExternalLink, Trash2 } from 'lucide-react';

interface TravelCardProps {
  id: string;
  thumbnail: string;
  title: string;
  tags: string[];
  memo: string;
  url: string;
  onDelete: (id: string) => void;
}

const TravelCard: React.FC<TravelCardProps> = ({ 
  id, 
  thumbnail, 
  title, 
  tags, 
  memo, 
  url, 
  onDelete 
}) => {
  return (
    <div className="group relative break-inside-avoid overflow-hidden rounded-3xl bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ring-1 ring-gray-200/50 mb-6">
      {/* Thumbnail */}
      <div className="relative overflow-hidden">
        <img 
          src={thumbnail || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop'} 
          alt={title}
          className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center gap-3">
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="rounded-full bg-white p-3 text-gray-900 shadow-lg transition-transform hover:scale-110 active:scale-95"
          >
            <ExternalLink size={20} />
          </a>
          <button 
            onClick={() => onDelete(id)}
            className="rounded-full bg-rose-500 p-3 text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
          {title || "제목 없음"}
        </h3>
        
        {/* Tags */}
        <div className="mb-3 flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span 
              key={index} 
              className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-200"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Memo */}
        {memo && (
          <p className="line-clamp-3 text-sm leading-relaxed text-gray-500">
            {memo}
          </p>
        )}
      </div>
    </div>
  );
};

export default TravelCard;
