import React, { useState } from 'react';
import { useUserDashboard } from '../hooks/useUserDashboard';
import { UserGrid } from './UserGrid';
import { UserDetails } from './UserDetails';
import type { User } from '../types';
import './UserDashboard.css';

export const UserDashboard: React.FC = () => {
  const { users, loading, error } = useUserDashboard();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  if (loading) {
    return <div className="loading-container">Loading users...</div>;
  }

  if (error) {
    return <div className="loading-container" style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">
        Network Directory
      </h1>
      <UserGrid users={users} onSelectUser={setSelectedUser} />
      {selectedUser && (
        <UserDetails user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
};
