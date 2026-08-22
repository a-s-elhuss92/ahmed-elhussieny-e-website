import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../AuthContext';
import { auth } from '../firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { Lock, X, LogIn, ChevronRight, ShieldCheck, AlertCircle } from 'lucide-react';
import AdminForm from './AdminForm';

export default function AdminSetup({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { user, isOwner, logout } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      // The AuthContext will automatically check if the user is an owner based on their email.
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const closeAndReset = () => {
    onClose();
    setTimeout(() => {
      setError('');
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className={`bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full ${user && isOwner ? "max-w-6xl" : "max-w-md"} overflow-hidden flex flex-col transition-all duration-300`}
        >
          <div className="bg-slate-900/95 border-b border-slate-800 p-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-bento-accent" />
              <h2 className="text-lg font-bold text-white">
                Admin Setup
              </h2>
            </div>
            <button onClick={closeAndReset} className="text-slate-400 hover:text-white transition-colors bg-slate-800 hover:bg-slate-700 p-1.5 rounded-full">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-6 relative min-h-[300px]">
            {!user ? (
              <div className="relative h-full flex flex-col justify-center">
                {error && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/50 text-red-400 text-sm p-3 rounded-lg flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-800 border border-slate-700 mb-3">
                    <LogIn className="h-6 w-6 text-slate-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Admin Authentication</h3>
                  <p className="text-slate-400 text-sm mt-1">Sign in with an authorized Google account to access the admin dashboard.</p>
                </div>

                <button
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full py-3 mt-2 bg-bento-accent hover:bg-bento-accent/90 text-slate-900 font-bold rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 text-sm"
                >
                  {loading ? 'Authenticating...' : (
                    <>
                      <LogIn className="h-4 w-4" />
                      Sign In with Google
                    </>
                  )}
                </button>
              </div>
            ) : !isOwner ? (
               <div className="relative h-full flex flex-col justify-center text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 text-red-400 mb-4 mx-auto border border-red-500/20">
                    <AlertCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Access Denied</h3>
                  <p className="text-slate-400 text-sm mb-6">The account <strong>{user.email}</strong> is not authorized as an administrator.</p>
                  
                  <button
                    onClick={() => { logout(); setError(''); }}
                    className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-lg transition-colors border border-slate-700"
                  >
                    Sign Out & Try Another Account
                  </button>
               </div>
            ) : (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-full"
              >
                <AdminForm />
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
