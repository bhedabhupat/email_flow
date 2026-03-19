import React from 'react';
import Navbar from '../../components/Navbar';
import AuthWrapper from '../../components/AuthWrapper';

export default function ProtectedLayout({ children }) {
  return (
    <AuthWrapper>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full">
          {children}
        </main>
      </div>
    </AuthWrapper>
  );
}
