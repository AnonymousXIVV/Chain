import React, { useState, useContext } from 'react';
import Modal from '../Modal/Modal';
import { updateUser } from '../../../api';
import { DataContext, NotificationContext } from '../../App';

const SetPasswordModal = ({ isOpen, onClose, user }) => {
  const { setUsers, logAdminAction } = useContext(DataContext);
  const showNotification = useContext(NotificationContext);
  const [newPassword, setNewPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) return;

    // In a real app, you'd hash this password before storing/sending
    updateUser(user.id, { password: newPassword })
      .then(() => {
        setUsers(prevUsers => prevUsers.map(u =>
          u.id === user.id ? { ...u, password: newPassword } : u
        ));
        logAdminAction('Admin', 'Set Client Password', `Set new password for client ${user.name}`);
        showNotification(`Password for ${user.name} has been reset.`, 'success');
        onClose();
      })
      .catch((error) => {
        console.error('[SetPasswordModal] updateUser failed:', error);
        showNotification(`Failed to update password for ${user.name}.`, 'error');
      });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Set Password for ${user ? user.name : ''}`}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="new-password" className="form-label">New Password</label>
          <input
            type="password"
            id="new-password"
            className="form-input"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-submit-card">Set Password</button>
      </form>
    </Modal>
  );
};

export default SetPasswordModal;
