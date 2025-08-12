import React from 'react';
import classNames from 'classnames';
import { AiOutlineClose } from 'react-icons/ai';

interface AlertProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const baseClasses = 'p-4 rounded-md shadow-md flex items-center';
  const typeClasses = {
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
    warning: 'bg-yellow-100 text-yellow-800'
  };

  return (
    <div className={classNames(baseClasses, typeClasses[type])} role="alert" aria-live="assertive">
      <span className="flex-1">{message}</span>
      {onClose && (
        <button onClick={onClose} aria-label="Close alert" className="ml-2">
          <AiOutlineClose />
        </button>
      )}
    </div>
  );
};

export default Alert;
