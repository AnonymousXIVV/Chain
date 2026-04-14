import React, { useContext, useState } from 'react';
import { DataContext } from '../contexts/DataContext';
import { ChangeNameModal, ChangeEmailModal, KycModal } from '../components/Modals';

const Profile = () => {
    const { userSettingsState } = useContext(DataContext);
    const [activeModal, setActiveModal] = useState(null);
    const { name, email } = userSettingsState;

    const getInitials = (name) => {
        if (!name) return '';
        return name.split(' ').map(n => n[0]).join('');
    }

  return (
    <div id="profile-page" className="page-content active">
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="table-container p-6 lg:col-span-full">
                <div className="text-center mb-6">
                    <div className="relative w-32 h-32 mx-auto mb-4">
                        <div id="profile-avatar-container" className="w-full h-full bg-gray-800 rounded-full flex items-center justify-center">
                            <span className="text-4xl font-bold" id="profile-avatar-initials">{getInitials(name)}</span>
                        </div>
                        <button className="absolute bottom-0 right-0 w-10 h-10 bg-accent-yellow rounded-full flex items-center justify-center shadow-lg hover:bg-yellow-500 transition-colors">
                            <i className="fas fa-camera text-black"></i>
                        </button>
                    </div>
                    <h2 className="text-xl font-bold mb-1" id="profile-full-name">{name}</h2>
                    <p className="text-text-secondary mb-4">ID: #24891</p>
                </div>
                <div className="space-y-4">
                    <div className="p-4 bg-gray-800 rounded-lg"><div className="flex items-center justify-between"><div><div className="text-sm text-text-secondary">Full Name</div><div className="font-semibold" id="profile-display-name">{name}</div></div><button className="btn-action btn-secondary ml-auto" id="change-name-btn" style={{padding: '8px 16px', fontSize: '0.875rem', borderRadius: '8px', flex: '0 0 auto'}} onClick={() => setActiveModal('change-name-modal')}>Change</button></div></div>
                    <div className="p-4 bg-gray-800 rounded-lg"><div className="flex items-center justify-between"><div><div className="text-sm text-text-secondary">Email Address</div><div className="font-semibold" id="profile-display-email">{email}</div></div><button className="btn-action btn-secondary ml-auto" id="change-email-btn" style={{padding: '8px 16px', fontSize: '0.875rem', borderRadius: '8px', flex: '0 0 auto'}} onClick={() => setActiveModal('change-email-modal')}>Change</button></div></div>
                    <div className="p-4 bg-gray-800 rounded-lg"><div className="flex items-center justify-between"><div><div className="text-sm text-text-secondary">KYC Status</div><div className="status-badge active inline-block mt-1">Verified</div></div><button id="start-kyc-btn" className="btn-action ml-auto" style={{padding: '8px 16px', fontSize: '0.875rem', borderRadius: '8px', flex: '0 0 auto'}} onClick={() => setActiveModal('kyc-modal')}>Update</button></div></div>
                    <div className="p-4 bg-gray-800 rounded-lg"><div className="flex items-center justify-between"><div><div className="text-sm text-text-secondary">Member Since</div><div className="font-semibold">January 15, 2025</div></div><div className="text-sm text-accent-yellow">248 days</div></div></div>
                </div>
            </div>
        </div>
        <ChangeNameModal activeModal={activeModal} setActiveModal={setActiveModal} />
        <ChangeEmailModal activeModal={activeModal} setActiveModal={setActiveModal} />
        <KycModal activeModal={activeModal} setActiveModal={setActiveModal} />
    </div>
  );
};


export default Profile;