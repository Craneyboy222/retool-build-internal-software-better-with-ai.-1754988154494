import React from 'react';
import 'tailwindcss/tailwind.css';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        {items.map((item, index) => (
          <li key={index} className="inline-flex items-center">
            {item.href ? (
              <a href={item.href} className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600">
                {item.label}
              </a>
            ) : (
              <span className="inline-flex items-center text-sm font-medium text-gray-500">
                {item.label}
              </span>
            )}
            {index < items.length - 1 && <span className="mx-2">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;