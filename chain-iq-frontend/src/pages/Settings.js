import React, { useContext } from 'react';
import { DataContext } from '../contexts/DataContext';

const Settings = () => {
    const { userSettingsState } = useContext(DataContext);

    const timezones = Intl.supportedValuesOf('timeZone');

  return (
    <div id="settings-page" className="page-content active">
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="table-container p-6">
                    <h3 className="text-xl font-bold mb-4">Account Settings</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-800 rounded-lg"><div className="flex items-center justify-between"><div><div className="font-semibold">Time Zone</div><div className="text-sm text-gray-400">Set your local time zone</div></div><select className="form-select w-48" id="timezone-select" defaultValue={userSettingsState.timezone}>
                            {timezones.map(tz => <option key={tz} value={tz}>{tz}</option>)}
                        </select></div></div>
                        <div className="p-4 bg-gray-800 rounded-lg"><div className="flex items-center justify-between"><div><div className="font-semibold">Currency Display</div><div className="text-sm text-gray-400">Default currency for display</div></div>
                            <select className="form-select w-32" id="currency-select" defaultValue={userSettingsState.currency}>
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                                <option value="GBP">GBP</option>
                                <option value="CAD">CAD</option>
                                <option value="AUD">AUD</option>
                            </select>
                        </div></div>
                    </div>
                </div>
                <div className="table-container p-6">
                    <h3 className="text-xl font-bold mb-4">Privacy Settings</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-800 rounded-lg"><div className="flex items-center justify-between"><div><div className="font-semibold">Activity Status</div><div className="text-sm text-gray-400">Show when you're active</div></div><label className="toggle-switch"><input type="checkbox" id="activity-status-toggle" defaultChecked={userSettingsState.onlineStatus}/><span className="toggle-slider"></span></label></div></div>
                        <div className="p-4 bg-gray-800 rounded-lg"><div className="flex items-center justify-between"><div><div className="font-semibold">Balance Display</div><div className="text-sm text-gray-400">Show balance on cards</div></div><label className="toggle-switch"><input type="checkbox" id="balance-display-toggle" defaultChecked={userSettingsState.showCardBalance}/><span className="toggle-slider"></span></label></div></div>
                    </div>
                </div>
            </div>
            <div className="table-container p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-xl font-bold">Security Settings</h3>
                        <p className="text-sm text-gray-400 mt-1">Manage your account security preferences</p>
                    </div>
                    <div className="w-10 h-10 bg-yellow-900/20 rounded-full flex items-center justify-center">
                        <i className="fas fa-shield-alt text-accent-yellow text-xl"></i>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Security Status Card */}
                    <div className="p-4 bg-gray-800 rounded-lg">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-green-900/20 flex items-center justify-center">
                                <i className="fas fa-check-circle text-accent-green text-xl"></i>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1">Security Status</h4>
                                <p className="text-sm text-gray-400">Your account is properly secured</p>
                                <div className="flex items-center gap-4 mt-3">
                                    <div className="flex items-center gap-2 text-xs text-gray-400">
                                        <i className="fas fa-check-circle text-accent-green"></i>
                                        2FA Enabled
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-400">
                                        <i className="fas fa-check-circle text-accent-green"></i>
                                        Strong Password
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Last Password Change Card */}
                    <div className="p-4 bg-gray-800 rounded-lg">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-900/20 flex items-center justify-center">
                                <i className="fas fa-clock text-accent-blue text-xl"></i>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1">Last Password Change</h4>
                                <p className="text-sm text-gray-400">30 days ago</p>
                                <div className="text-xs text-gray-400 mt-3">
                                    <i className="fas fa-info-circle"></i>
                                    We recommend changing your password every 90 days
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Password Change Form */}
                    <div className="lg:col-span-2 mt-2">
                        <div className="bg-gray-800 rounded-lg p-6">
                            <h4 className="font-semibold mb-4 flex items-center gap-2">
                                <i className="fas fa-key text-accent-yellow"></i>
                                Change Password
                            </h4>
                            <form id="change-password-form" className="space-y-4">
                                <div className="grid gap-4 lg:grid-cols-2">
                                    <div className="form-group">
                                        <label htmlFor="current-password" className="form-label flex items-center gap-2">
                                            <span>Current Password</span>
                                            <i className="fas fa-circle-info text-gray-400 text-xs" title="Enter your current password"></i>
                                        </label>
                                        <div className="relative">
                                            <input type="password" id="current-password" className="form-input pr-10" required/>
                                            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-accent-yellow password-toggle" data-target="current-password">
                                                <i className="fas fa-eye"></i>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="new-password" className="form-label flex items-center gap-2">
                                            <span>New Password</span>
                                            <i className="fas fa-circle-info text-gray-400 text-xs" title="Password must be at least 8 characters"></i>
                                        </label>
                                        <div className="relative">
                                            <input type="password" id="new-password" className="form-input pr-10" required minLength="8"/>
                                            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-accent-yellow password-toggle" data-target="new-password">
                                                <i className="fas fa-eye"></i>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="form-group lg:col-span-2">
                                        <label htmlFor="confirm-password" className="form-label">Confirm New Password</label>
                                        <div className="relative">
                                            <input type="password" id="confirm-password" className="form-input pr-10" required/>
                                            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-accent-yellow password-toggle" data-target="confirm-password">
                                                <i className="fas fa-eye"></i>
                                            </button>
                                        </div>

                                        <div id="password-strength" className="hidden mt-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="text-sm font-semibold text-gray-400">Password Strength:</div>
                                                <div id="strength-text" className="text-sm font-medium"></div>
                                            </div>
                                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden mb-3">
                                                <div id="strength-bar" className="h-full transition-all duration-300" style={{width: '0%'}}></div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-400">
                                                <div className="flex items-center gap-2">
                                                    <i className="fas fa-check-circle requirement-check"></i>
                                                    8+ characters
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <i className="fas fa-check-circle requirement-check"></i>
                                                    Uppercase letter
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <i className="fas fa-check-circle requirement-check"></i>
                                                    Number
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <i className="fas fa-check-circle requirement-check"></i>
                                                    Special character
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 pt-4">
                                    <button type="submit" className="btn-action">
                                        <i className="fas fa-key mr-2"></i>
                                        Update Password
                                    </button>
                                    <button type="button" className="btn-action btn-secondary" onClick={(e) => e.target.form.reset()}>
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Settings;