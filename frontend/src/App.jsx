import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import UserDetails from './pages/UserDetails';
import { UserProvider } from './contexts/UserContext';
import UserForm from './components/UserForm';

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/user/:id" element={<UserDetails />} />
          <Route path="/create" element={<UserForm />} />
          <Route path="/edit/:id" element={<UserForm existingUser={true} />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
