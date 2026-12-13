import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          background: '#070605',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            border: '14px solid #F7931A',
            borderRightColor: 'transparent',
            borderRadius: 24,
            display: 'flex',
          }}
        />
      </div>
    ),
    size,
  );
}
