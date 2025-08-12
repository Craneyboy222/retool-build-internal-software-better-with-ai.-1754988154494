import React from 'react';

const Layout: React.FC = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Enterprise App</title>
      </head>
      <body>
        <div id="app">
          {children}
        </div>
      </body>
    </html>
  );
};

export default Layout;