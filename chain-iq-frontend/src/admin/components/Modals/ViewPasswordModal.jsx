import React from 'react';
import Modal from '../Modal/Modal';

const ViewPasswordModal = ({ isOpen, onClose, user }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Password for ${user ? user.name : ''}`}>
      <div className="form-group">
        <label className="form-label">Password</label>
        <input
          type="text"
          className="form-input"
          value={user ? user.password : ''}
          readOnly
        />
      </div>
      <p className="text-sm text-text-secondary mt-2">For demonstration purposes only. In a real application, passwords should never be viewable.</p>
    </Modal>
  );
};

export default ViewPasswordModal;
