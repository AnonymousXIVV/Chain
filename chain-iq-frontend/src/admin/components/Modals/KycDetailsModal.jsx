import React, { useState, useContext } from 'react';
import Modal from '../Modal/Modal';
import { updateUser } from '../../../api';
import { DataContext, NotificationContext } from '../../App';

const KycDetailsModal = ({ isOpen, onClose, user }) => {
  const { setUsers, logAdminAction } = useContext(DataContext);
  const showNotification = useContext(NotificationContext);
  const [kycStatus, setKycStatus] = useState(user ? user.kycStatus : 'Pending');
  const [kycNotes, setKycNotes] = useState(user ? user.kycNotes : '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) return;

    updateUser(user.id, { kycStatus, kycNotes })
      .then(() => {
        setUsers(prevUsers => prevUsers.map(u =>
          u.id === user.id ? { ...u, kycStatus: kycStatus, kycNotes: kycNotes } : u
        ));
        logAdminAction('Admin', 'Update KYC Status', `Updated KYC status for client ${user.name} to ${kycStatus}`);
        showNotification(`KYC status for ${user.name} updated to ${kycStatus}.`, 'success');
        onClose();
      })
      .catch((error) => {
        console.error('[KycDetailsModal] updateUser failed:', error);
        showNotification(`Failed to update KYC status for ${user.name}.`, 'error');
      });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`KYC Details for ${user ? user.name : ''}`}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="kyc-status" className="form-label">KYC Status</label>
          <select
            id="kyc-status"
            className="form-select"
            value={kycStatus}
            onChange={(e) => setKycStatus(e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="Verified">Verified</option>
            <option value="Rejected">Rejected</option>
            <option value="Not Submitted">Not Submitted</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="kyc-notes" className="form-label">Notes</label>
          <textarea
            id="kyc-notes"
            className="form-textarea"
            rows="4"
            value={kycNotes}
            onChange={(e) => setKycNotes(e.target.value)}
          ></textarea>
        </div>
        <button type="submit" className="btn-submit-card">Update KYC</button>
      </form>
    </Modal>
  );
};

export default KycDetailsModal;
