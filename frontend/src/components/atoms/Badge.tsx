import React from 'react';

interface Props {
  label: string;
  color: string;
  bg: string;
}

export default function Badge({ label, color, bg }: Props) {
  return (
    <span style={{
      background: bg,
      color,
      padding: '3px 10px',
      borderRadius: '12px',
      fontWeight: 600,
      fontSize: '12px',
    }}>
      {label}
    </span>
  );
}