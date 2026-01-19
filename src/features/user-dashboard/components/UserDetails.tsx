import React from 'react';
import type { User } from '../types';

interface UserDetailsProps {
  user: User;
  onClose: () => void;
}

export const UserDetails: React.FC<UserDetailsProps> = ({ user, onClose }) => {
  return (
    <div className="details-overlay" onClick={onClose}>
      <div
        className="details-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close details"
        >
          &times;
        </button>

        <div className="details-content">
          <img
            src={user.picture.large}
            alt={`${user.name.first} ${user.name.last}`}
            className="details-avatar"
          />
          <h2>
            {user.name.title} {user.name.first} {user.name.last}
          </h2>

          <div className="details-info">
            <div className="info-row">
              <span className="info-label">Email:</span>
              <span>{user.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Phone:</span>
              <span>{user.phone}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Location:</span>
              <span>
                {user.location.city}, {user.location.country}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Age:</span>
              <span>{user.dob.age}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
