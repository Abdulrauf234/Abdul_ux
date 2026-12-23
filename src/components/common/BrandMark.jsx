import React from 'react';

export default function BrandMark({ label = 'ABDUL_DX', size = 'md' }) {
  const fontSize = size === 'lg' ? '1.35rem' : size === 'sm' ? '0.88rem' : '0.98rem';
  const parts = String(label || 'ABDUL_DX').split('_');
  const head = parts[0] || 'ABDUL';
  const tail = parts.length > 1 ? parts.slice(1).join('_') : '';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.12rem',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize,
        letterSpacing: '-0.03em',
        color: 'var(--ink-primary)',
        lineHeight: 1,
        userSelect: 'none',
      }}
    >
      <span>{head}</span>
      {tail ? (
        <>
          <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
            _
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: '0.88em' }}>
            {tail}
          </span>
        </>
      ) : (
        <span
          style={{
            width: '5px',
            height: '5px',
            borderRadius: '50%',
            background: 'var(--accent)',
            marginLeft: '3px',
            marginBottom: '1px',
          }}
        />
      )}
    </span>
  );
}
