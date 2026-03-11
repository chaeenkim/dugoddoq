'use client';

import { useState, useEffect } from 'react';

export interface TravelItem {
  id: string;
  url: string;
  tags: string[];
  memo: string;
  title: string;
  thumbnail: string;
  createdAt: number;
}

// 실제로 작동하는 여행 관련 Unsplash 이미지들
const TRAVEL_THUMBNAILS = [
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop', // 일본 도쿄
  'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=800&auto=format&fit=crop', // 도쿄 타워
  'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800&auto=format&fit=crop', // 파리
  'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&auto=format&fit=crop', // 파리 에펠탑
  'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop', // 산토리니
  'https://images.unsplash.com/photo-1504214208698-ea1916a2195a?q=80&w=800&auto=format&fit=crop', // 방콕
  'https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=800&auto=format&fit=crop', // 음식
  'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=800&auto=format&fit=crop', // 맛집
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=800&auto=format&fit=crop', // 호텔
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop', // 리조트
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', // 해변
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop', // 도로 여행
];

export const useTravelData = () => {
  const [items, setItems] = useState<TravelItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedData = localStorage.getItem('travel_archive_data');
    if (savedData) {
      setItems(JSON.parse(savedData));
    }
    setIsLoading(false);
  }, []);

  const saveData = (newItems: TravelItem[]) => {
    setItems(newItems);
    localStorage.setItem('travel_archive_data', JSON.stringify(newItems));
  };

  const addItem = async (data: { url: string; tags: string[]; memo: string }) => {
    // URL에서 도메인 추출하여 제목 생성
    let domain = '';
    try {
      domain = new URL(data.url).hostname.replace('www.', '');
    } catch {
      domain = data.url;
    }

    const randomThumbnail = TRAVEL_THUMBNAILS[Math.floor(Math.random() * TRAVEL_THUMBNAILS.length)];

    const newItem: TravelItem = {
      id: Math.random().toString(36).substr(2, 9),
      url: data.url,
      tags: data.tags,
      memo: data.memo,
      title: domain,
      thumbnail: randomThumbnail,
      createdAt: Date.now(),
    };

    const updatedItems = [newItem, ...items];
    saveData(updatedItems);
  };

  const deleteItem = (id: string) => {
    const updatedItems = items.filter(item => item.id !== id);
    saveData(updatedItems);
  };

  return { items, addItem, deleteItem, isLoading };
};
