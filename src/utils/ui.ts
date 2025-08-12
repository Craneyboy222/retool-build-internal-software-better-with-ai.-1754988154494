import React from 'react';

export const Button = ({ onClick, children }: { onClick: () => void, children: React.ReactNode }) => {
  return <button onClick={onClick}>{children}</button>;
};

export const Input = ({ value, onChange }: { value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => {
  return <input value={value} onChange={onChange} />;
};

export const Modal = ({ isOpen, onClose, children }: { isOpen: boolean, onClose: () => void, children: React.ReactNode }) => {
  if (!isOpen) return null;
  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        {children}
      </div>
    </div>
  );
};