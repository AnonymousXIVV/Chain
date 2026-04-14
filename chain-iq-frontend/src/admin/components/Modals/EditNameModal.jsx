import React, { useState, useContext } from 'react';
import Modal from '../Modal/Modal';
import { updateUser } from '../../../api';
import { DataContext, NotificationContext } from '../../App';

const EditNameModal = ({ isOpen, onClose, user }) => {
  const { setUsers, logAdminAction } = useContext(DataContext);
  const showNotification = useContext(NotificationContext);
  const [newName, setNewName] = useState(user ? user.name : '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) return;

    updateUser(user.id, { name: newName })
      .then(() => {
        setUsers(prevUsers => prevUsers.map(u =>
          u.id === user.id ? { ...u, name: newName } : u
        ));
        logAdminAction('Admin', 'Edit Client Name', `Changed name for client ${user.name} to ${newName}`);
        showNotification(`Name for ${user.name} updated to ${newName}.`, 'success');
        onClose();
      })
      .catch((error) => {
        console.error('[EditNameModal] updateUser failed:', error);
        showNotification(`Failed to update name for ${user.name}.`, 'error');
      });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Edit Name for ${user ? user.name : ''}`}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="new-name" className="form-label">New Name</label>
          <input
            type="text"
            id="new-name"
            className="form-input"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-submit-card">Update Name</button>
      </form>
    </Modal>
  );
};

export default EditNameModal;
