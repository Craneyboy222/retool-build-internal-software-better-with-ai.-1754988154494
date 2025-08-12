import React from 'react';
import { AiOutlineClose } from 'react-icons/ai';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4 flex items-start">
      <div className="flex-1">
        <h4 className="font-bold text-lg">{title}</h4>
        <p>{message}</p>
      </div>
      <button onClick={onClose} aria-label="Close notification" className="ml-4">
        <AiOutlineClose />
      </button>
    </div>
  );
};

export default Notification;
