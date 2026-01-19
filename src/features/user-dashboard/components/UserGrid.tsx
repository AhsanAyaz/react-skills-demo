import React from 'react';
import type { User } from '../types';

interface UserGridProps {
  users: User[];
  onSelectUser: (user: User) => void;
}

export const UserGrid: React.FC<UserGridProps> = ({ users, onSelectUser }) => {
  return (
    <div className="user-grid">
      {users.map((user) => (
        <div
          key={user.login.uuid}
          className="glass-card"
          onClick={() => onSelectUser(user)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              onSelectUser(user);
            }
          }}
        >
          <img
            src={user.picture.large}
            alt={`${user.name.first} ${user.name.last}`}
            className="user-avatar"
            loading="lazy"
          />
          <h3 className="user-name">
            {user.name.first} {user.name.last}
          </h3>
          <p className="user-email">{user.email}</p>
        </div>
      ))}
    </div>
  );
};
