"use client";
import React from 'react';

// Main default export
export default function OrbitalReader({ children }: { children?: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: '#f8fafc', padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {children || <h1>Welcome to NovaRead</h1>}
      </div>
    </div>
  );
}

// Named export just in case the dynamic loader is looking for it this way
export { OrbitalReader };