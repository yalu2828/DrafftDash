import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './components/Login';
import Navbar from './components/layout/Navbar';
import NotificationStack from './components/NotificationStack';

export default function App() {
  const auth = useSelector((state) => state.auth);
  const token = auth?.token;

  return (
    <BrowserRouter>
      <div className="app-container">
        <NotificationStack />
        {token ? (
          <>
            <Navbar />
            <main>
              <div style={{ padding: '24px' }}>DraftDash Main Content</div>
            </main>
          </>
        ) : (
          <Login />
        )}
      </div>
    </BrowserRouter>
  );
}