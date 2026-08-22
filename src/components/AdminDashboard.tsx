import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../AuthContext';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, updateEmail, updatePassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { saveFileToDB } from '../lib/storageHelper';
import { X, Lock, LogIn, Save, Upload, Plus, Trash2, Eye, EyeOff, LayoutDashboard } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function AdminDashboard({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { user, isOwner, editMode, setEditMode, logout } = useAuth();
  const { isRtl } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Global Settings State
  const [heroVideoUrl, setHeroVideoUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isUpdatingCredentials, setIsUpdatingCredentials] = useState(false);
  const [credentialsMsg, setCredentialsMsg] = useState({ type: '', text: '' });

  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [isCreatingAdmin, setIsCreatingAdmin] = useState(false);
  const [createAdminMsg, setCreateAdminMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    if (isOwner) {
      const fetchSettings = async () => {
        try {
          const docSnap = await getDoc(doc(db, 'portfolio', 'globalSettings'));
          if (docSnap.exists() && docSnap.data().heroVideoUrl) {
            setHeroVideoUrl(docSnap.data().heroVideoUrl);
          }
        } catch (err) {
          console.error("Error loading settings", err);
        }
      };
      fetchSettings();
    }
  }, [isOwner]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };



  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail || !newAdminPassword) return;
    
    setIsCreatingAdmin(true);
    setCreateAdminMsg({ type: '', text: '' });
    
    try {
      // NOTE: This will automatically sign out the current admin and sign in as the new admin.
      await createUserWithEmailAndPassword(auth, newAdminEmail, newAdminPassword);
      setCreateAdminMsg({ type: 'success', text: 'New admin created successfully. You are now logged in as the new admin.' });
      setNewAdminEmail('');
      setNewAdminPassword('');
    } catch (err: any) {
      console.error(err);
      setCreateAdminMsg({ type: 'error', text: err.message || 'Failed to create new admin' });
    } finally {
      setIsCreatingAdmin(false);
    }
  };

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsUpdatingCredentials(true);
    setCredentialsMsg({ type: '', text: '' });
    
    try {
      if (newEmail && newEmail !== user.email) {
        await updateEmail(user, newEmail);
      }
      if (newPassword) {
        await updatePassword(user, newPassword);
      }
      
      setCredentialsMsg({ type: 'success', text: 'Credentials updated successfully. Please sign in again with the new credentials if required.' });
      setNewEmail('');
      setNewPassword('');
    } catch (err: any) {
      console.error(err);
      
      if (err.code === 'auth/requires-recent-login') {
         setCredentialsMsg({ type: 'error', text: 'This operation is sensitive and requires recent authentication. Please sign out and sign in again before trying.' });
      } else {
         setCredentialsMsg({ type: 'error', text: err.message || 'Failed to update credentials' });
      }
    } finally {
      setIsUpdatingCredentials(false);
    }
  };

  const saveSettings = async () => {
    setIsSaving(true);
    try {
      await setDoc(doc(db, 'portfolio', 'globalSettings'), { heroVideoUrl }, { merge: true });
      alert('Settings saved successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to save settings.');
    }
    setIsSaving(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col"
      >
        <div className="sticky top-0 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 p-6 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <LayoutDashboard className="h-6 w-6 text-bento-accent" />
            {isRtl ? 'لوحة تحكم الإدارة' : 'Admin Dashboard'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors bg-slate-800 hover:bg-slate-700 p-2 rounded-full">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 flex-grow">
          {(!user || !isOwner) ? null : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Global Settings */}
                <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl">
                  <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">Global Settings</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">Hero Video Embed URL (e.g., YouTube iframe src)</label>
                      <input
                        type="url"
                        value={heroVideoUrl}
                        onChange={e => setHeroVideoUrl(e.target.value)}
                        placeholder="https://www.youtube.com/embed/..."
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-bento-accent text-sm"
                      />
                      <p className="text-xs text-slate-500 mt-2">Provide a valid YouTube embed URL to replace the local video. If empty, the local video will be used.</p>
                    </div>

                    <button
                      onClick={saveSettings}
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors border border-slate-700 disabled:opacity-50"
                    >
                      <Save className="h-4 w-4" />
                      {isSaving ? 'Saving...' : 'Save Settings'}
                    </button>
                  </div>
                </div>

                {/* Edit Mode Toggle */}
                <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">Content Editing</h3>
                    <p className="text-sm text-slate-400 mb-6">
                      Enable Inline Edit Mode to manage sections, upload project PDFs, and modify recommendations directly on the website pages.
                    </p>
                  </div>
                  <div className="flex gap-4 mt-auto">
                    <button
                      onClick={() => setEditMode(!editMode)}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
                        editMode 
                          ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20' 
                          : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                      }`}
                    >
                      {editMode ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      {editMode ? 'Disable Inline Editing' : 'Enable Inline Editing'}
                    </button>
                  </div>
                </div>

              </div>

              {/* Account Management */}
              <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Signed in as {user?.email}</h3>
                    <p className="text-sm text-slate-400">You have full administrative access.</p>
                  </div>
                  <button
                    onClick={logout}
                    className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Sign Out
                  </button>
                </div>

                <div>
                   <h4 className="font-semibold text-white mb-4">Update Credentials</h4>
                   {credentialsMsg.text && (
                     <div className={`p-3 rounded-lg mb-4 text-sm ${credentialsMsg.type === 'error' ? 'bg-red-500/10 border border-red-500/50 text-red-400' : 'bg-emerald-500/10 border border-emerald-500/50 text-emerald-400'}`}>
                       {credentialsMsg.text}
                     </div>
                   )}
                   <form onSubmit={handleUpdateCredentials} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                       <label className="block text-sm font-medium text-slate-300 mb-1">New Email (Optional)</label>
                       <input
                         type="email"
                         value={newEmail}
                         onChange={e => setNewEmail(e.target.value)}
                         placeholder={user?.email || ''}
                         className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-bento-accent text-sm"
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-slate-300 mb-1">New Password (Optional)</label>
                       <input
                         type="password"
                         value={newPassword}
                         onChange={e => setNewPassword(e.target.value)}
                         placeholder="Leave blank to keep current"
                         className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-bento-accent text-sm"
                         minLength={6}
                       />
                     </div>
                     <div className="md:col-span-2 mt-2">
                       <button
                         type="submit"
                         disabled={isUpdatingCredentials || (!newEmail && !newPassword)}
                         className="bg-bento-accent hover:bg-bento-accent/90 text-slate-950 px-6 py-2.5 rounded-lg text-sm font-bold transition-colors disabled:opacity-50"
                       >
                         {isUpdatingCredentials ? 'Updating...' : 'Update Credentials'}
                       </button>
                     </div>
                   </form>
                </div>

                <div>
                   <h4 className="font-semibold text-white mb-4">Create New Admin</h4>
                   {createAdminMsg.text && (
                     <div className={`p-3 rounded-lg mb-4 text-sm ${createAdminMsg.type === 'error' ? 'bg-red-500/10 border border-red-500/50 text-red-400' : 'bg-emerald-500/10 border border-emerald-500/50 text-emerald-400'}`}>
                       {createAdminMsg.text}
                     </div>
                   )}
                   <form onSubmit={handleCreateAdmin} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                       <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
                       <input
                         type="email"
                         required
                         value={newAdminEmail}
                         onChange={e => setNewAdminEmail(e.target.value)}
                         placeholder="newadmin@example.com"
                         className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-bento-accent text-sm"
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
                       <input
                         type="password"
                         required
                         value={newAdminPassword}
                         onChange={e => setNewAdminPassword(e.target.value)}
                         placeholder="Min. 6 characters"
                         className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-bento-accent text-sm"
                         minLength={6}
                       />
                     </div>
                     <div className="md:col-span-2 mt-2">
                       <button
                         type="submit"
                         disabled={isCreatingAdmin || !newAdminEmail || !newAdminPassword}
                         className="bg-bento-accent hover:bg-bento-accent/90 text-slate-950 px-6 py-2.5 rounded-lg text-sm font-bold transition-colors disabled:opacity-50"
                       >
                         {isCreatingAdmin ? 'Creating...' : 'Create Admin'}
                       </button>
                       <p className="text-xs text-slate-500 mt-2">Note: Creating a new admin will automatically sign you in as the new user.</p>
                     </div>
                   </form>
                </div>
              </div>

            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
