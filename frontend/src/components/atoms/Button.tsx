import React from 'react';

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'danger' | 'secondary';
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const styles: Record<string, React.CSSProperties> = {
  primary: { background: '#4f46e5', color: '#fff' },
  danger: { background: '#ef4444', color: '#fff' },
  secondary: { background: '#e5e7eb', color: '#374151' },
};

export default function Button({ children, onClick, variant = 'primary', type = 'button', disabled }: Props) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...styles[variant],
        padding: '8px 16px',
        border: 'none',
        borderRadius: '8px',
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontSize: '14px',
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
}