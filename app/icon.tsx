// app/icon.tsx
// Next.js will auto-generate /favicon.ico from this file

import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          fontWeight: 800,
          fontSize: 18,
          color: '#ffffff',
          letterSpacing: '-1px',
        }}
      >
        A
      </div>
    ),
    { ...size }
  );
}