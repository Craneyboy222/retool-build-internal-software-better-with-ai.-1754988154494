import React, { ReactNode, useState } from 'react';
import { Transition } from '@headlessui/react';
import classNames from 'classnames';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  width?: string;
  ariaLabel: string;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children, width = 'w-80', ariaLabel }) => {
  return (
    <Transition show={isOpen}>
      <div className="fixed inset-0 z-40 flex">
        <Transition.Child
          enter="transition-opacity ease-linear duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity ease-linear duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
          className="fixed inset-0 bg-black bg-opacity-50"
          aria-hidden="true"
        />
        <Transition.Child
          enter="transition ease-in-out duration-300 transform"
          enterFrom="translate-x-full"
          enterTo="translate-x-0"
          leave="transition ease-in-out duration-300 transform"
          leaveFrom="translate-x-0"
          leaveTo="translate-x-full"
          className={classNames('relative flex flex-col h-full bg-white shadow-xl', width)}
          role="dialog"
          aria-label={ariaLabel}
        >
          <div className="flex-1 h-0 overflow-y-auto">{children}</div>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-0 right-0 mt-4 mr-4 text-gray-500 hover:text-gray-900 focus:outline-none"
          >
            <span className="sr-only">Close panel</span>
            &times;
          </button>
        </Transition.Child>
      </div>
    </Transition>
  );
};

export default Drawer;
