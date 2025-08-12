import React, { useEffect } from 'react';
import { AiOutlineClose } from 'react-icons/ai';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white p-3 rounded-md shadow-lg flex items-center">
      <span className="flex-1">{message}</span>
      <button onClick={onClose} aria-label="Close toast" className="ml-2">
        <AiOutlineClose />
      </button>
    </div>
  );
};

export default Toast;
