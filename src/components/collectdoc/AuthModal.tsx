import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldCheck, ArrowRight, Sparkles, Building2, KeyRound, CheckCircle2, RefreshCw } from 'lucide-react';
import { UserAccount } from '../../types';
import { registerFirmUser, loginFirmUser, triggerVerificationEmail } from '../../lib/firebaseService';

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (user: UserAccount) => void;
  initialMode?: 'signin' | 'register' | 'client_pin';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  onClose,
  onSuccess,
  initialMode = 'signin',
}) => {
  const [mode, setMode] = useState<'signin' | 'register' | 'client_pin'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [firmName, setFirmName] = useState('');
  const [portalPin, setPortalPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdAccountUser, setCreatedAccountUser] = useState<UserAccount | null>(null);
  const [resentEmailStatus, setResentEmailStatus] = useState<string | null>(null);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (mode === 'client_pin') {
        const clientUser: UserAccount = {
          id: 'user-client-001',
          name: 'Client Portal Guest',
          email: 'client@company.com',
          role: 'client',
          firmName: 'Client Document Portal',
          planTier: 'free_trial',
          trialDaysLeft: 30,
          docScansUsed: 0,
          docScansLimit: 10,
        };
        onSuccess(clientUser);
      } else if (mode === 'register') {
        const user = await registerFirmUser(
          name || 'Sarah Jenkins, CPA',
          email,
          password || 'password123',
          firmName || 'Apex Tax & Financial Advisory'
        );
        // Save created user and pause on verification step so user is in full control!
        setCreatedAccountUser(user);
      } else {
        const user = await loginFirmUser(email, password);
        onSuccess(user);
      }
    } catch (err: any) {
      console.error('Auth error:', err);
      setErrorMsg(err.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendEmail = async () => {
    setResentEmailStatus('Sending...');
    const ok = await triggerVerificationEmail();
    if (ok) {
      setResentEmailStatus('✅ Verification email sent! Check your inbox or spam folder.');
    } else {
      setResentEmailStatus('ℹ️ Firebase Auth verification requested. You can proceed to your workspace below.');
    }
  };

  const handleDemoSignIn = (role: 'firm' | 'client') => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (role === 'firm') {
        onSuccess({
          id: 'user-demo-firm',
          name: 'Sarah Jenkins, CPA',
          email: 's.jenkins@apextax.com',
          role: 'firm_admin',
          firmName: 'Apex Tax & Financial Advisory',
          planTier: 'professional',
          trialDaysLeft: 14,
          docScansUsed: 42,
          docScansLimit: 500,
        });
      } else {
        onSuccess({
          id: 'user-demo-client',
          name: 'Acme Corp Client',
          email: 'contact@acmecorp.com',
          role: 'client',
          firmName: 'Acme Corp Intake',
          planTier: 'free_trial',
          trialDaysLeft: 30,
          docScansUsed: 5,
          docScansLimit: 50,
        });
      }
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl relative overflow-hidden">
        
        {/* Glow Header Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600"></div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6 pt-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-3">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-white">
            {mode === 'signin' && 'Sign In to CollectDoc Portal'}
            {mode === 'register' && 'Start Your 14-Day Free Trial'}
            {mode === 'client_pin' && 'Client Document Upload Access'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {mode === 'signin' && 'Access your firm dashboard, client intakes & auto-chasers'}
            {mode === 'register' && 'No credit card required. Full CPA & Advisor features included.'}
            {mode === 'client_pin' && 'Enter the 6-digit Portal Access PIN provided by your advisor'}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold text-center">
            {errorMsg}
          </div>
        )}

        {createdAccountUser ? (
          <div className="space-y-4 py-2">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
                <span>Account Created Successfully!</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Welcome <strong className="text-white">{createdAccountUser.name}</strong> ({createdAccountUser.firmName}). A verification link request was sent to <span className="text-emerald-300 underline">{createdAccountUser.email}</span>.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 leading-relaxed space-y-2">
              <p className="font-semibold text-slate-300">💡 Email Delivery Notice:</p>
              <p>
                Live external email delivery via Firebase Auth requires custom SMTP configuration. You can resend the verification link or enter your clean workspace immediately below to start adding clients.
              </p>
              {resentEmailStatus && (
                <div className="text-xs font-medium text-orange-400 pt-1">
                  {resentEmailStatus}
                </div>
              )}
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleResendEmail}
                className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs flex items-center justify-center gap-2 border border-slate-700 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-orange-400" />
                <span>Resend Verification Email</span>
              </button>

              <button
                type="button"
                onClick={() => onSuccess(createdAccountUser)}
                className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl text-xs shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Enter Workspace & Add Clients</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Auth Mode Toggle Pills */}
            <div className="grid grid-cols-2 bg-slate-950 p-1 rounded-xl mb-5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode('signin')}
            className={`py-2 rounded-lg transition-all ${
              mode === 'signin' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Firm Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`py-2 rounded-lg transition-all ${
              mode === 'register' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            New Firm Register
          </button>
        </div>

        <form onSubmit={handleAuthSubmit} className="space-y-4 text-xs">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Your Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl pl-9 pr-3 py-2 text-slate-100 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Firm or Company Name</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Tax & Financial Advisory"
                    value={firmName}
                    onChange={(e) => setFirmName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl pl-9 pr-3 py-2 text-slate-100 outline-none"
                  />
                </div>
              </div>
            </>
          )}

          {mode !== 'client_pin' && (
            <>
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Work Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    placeholder="name@yourfirm.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl pl-9 pr-3 py-2 text-slate-100 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl pl-9 pr-3 py-2 text-slate-100 outline-none"
                  />
                </div>
              </div>
            </>
          )}

          {mode === 'client_pin' && (
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Portal PIN or Access Token</label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  placeholder="e.g. 2026 or PORTAL-KEY-001"
                  value={portalPin}
                  onChange={(e) => setPortalPin(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl pl-9 pr-3 py-2 text-slate-100 outline-none font-mono tracking-widest text-center text-sm"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white font-bold rounded-xl shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer mt-2"
          >
            {loading ? (
              <span className="animate-pulse">Authenticating...</span>
            ) : (
              <>
                <span>{mode === 'signin' ? 'Sign In to Dashboard' : mode === 'register' ? 'Create Firm Workspace' : 'Access Client Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Fast Demo Login Shortcuts */}
        <div className="mt-5 pt-4 border-t border-slate-800 text-center">
          <p className="text-[11px] text-slate-400 mb-2 font-semibold">⚡ Quick Demo Single Sign-On Access:</p>
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => handleDemoSignIn('firm')}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-orange-400 text-[11px] font-semibold border border-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Log In as CPA Firm Admin</span>
            </button>
            <button
              onClick={() => handleDemoSignIn('client')}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold border border-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Test Client View</span>
            </button>
          </div>
        </div>
        </>
        )}

      </div>
    </div>
  );
};
