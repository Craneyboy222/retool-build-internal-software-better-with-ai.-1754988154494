import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4 shadow-md">
      <nav aria-label="Sidebar Navigation">
        <ul>
          <li><NavLink to="/dashboard" activeClassName="font-bold">Dashboard</NavLink></li>
          <li><NavLink to="/connections" activeClassName="font-bold">Connections</NavLink></li>
          <li><NavLink to="/users" activeClassName="font-bold">User Management</NavLink></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;