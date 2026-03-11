import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TravelArchive – 나만의 여행 자료 수집',
  description: '웹에서 발견한 여행지, 맛집, 숙소 정보를 한곳에 수집하고 카테고리별로 관리하세요.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
