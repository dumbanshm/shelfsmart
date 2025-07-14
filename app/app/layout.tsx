import { ReactNode } from 'react';
import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Sidebar />
      <main className="md:ml-64 p-6 transition-all duration-300">
        {children}
      </main>
    </div>
  );
} 