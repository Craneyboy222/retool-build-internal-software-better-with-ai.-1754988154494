import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main Navigation">
      <ul className="flex space-x-4">
        <li><NavLink to="/" activeClassName="text-yellow-300">Home</NavLink></li>
        <li><NavLink to="/tools" activeClassName="text-yellow-300">Tools</NavLink></li>
        <li><NavLink to="/analytics" activeClassName="text-yellow-300">Analytics</NavLink></li>
        <li><NavLink to="/settings" activeClassName="text-yellow-300">Settings</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;