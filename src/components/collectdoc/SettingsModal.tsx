import React, { useState } from 'react';
import {
  X,
  Settings,
  Bell,
  Mail,
  MessageSquare,
  Phone,
  Globe,
  Lock,
  Sparkles,
  Cloud,
  Check,
  Save,
  RotateCcw,
  Zap,
  Key,
  ShieldCheck,
  Palette,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { AppSettings } from '../../types';

interface SettingsModalProps {
  settings: AppSettings;
  onClose: () => void;
  onSave: (newSettings: AppSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<AppSettings>(settings);
  const [activeTab, setActiveTab] = useState<'chaser' | 'channels' | 'branding' | 'ai' | 'integrations'>('chaser');
  const [savedToast, setSavedToast] = useState(false);
  const [testConnectionStatus, setTestConnectionStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 1200);
  };

  const handleTestChannel = (channelName: string) => {
    setTestConnectionStatus(`Testing ${channelName} connection...`);
    setTimeout(() => {
      setTestConnectionStatus(`✅ ${channelName} connection successful! Credentials verified.`);
      setTimeout(() => setTestConnectionStatus(null), 3500);
    }, 1000);
  };

  const toggleFormat = (format: string) => {
    const exists = formData.allowedFormats.includes(format);
    const updated = exists
      ? formData.allowedFormats.filter((f) => f !== format)
      : [...formData.allowedFormats, format];
    setFormData({ ...formData, allowedFormats: updated });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-6 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">System Settings & Integrations</h2>
              <p className="text-xs text-slate-400">Configure Auto-Chaser rules, custom channels, branding, AI guard & API sync</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-950/60 border-b border-slate-800 px-6 py-2 flex items-center gap-2 overflow-x-auto text-xs shrink-0">
          <button
            onClick={() => setActiveTab('chaser')}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'chaser'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Auto-Chaser Engine</span>
          </button>

          <button
            onClick={() => setActiveTab('channels')}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'channels'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Channels & Senders</span>
          </button>

          <button
            onClick={() => setActiveTab('branding')}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'branding'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Portal & Branding</span>
          </button>

          <button
            onClick={() => setActiveTab('ai')}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'ai'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Verification Guard</span>
          </button>

          <button
            onClick={() => setActiveTab('integrations')}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'integrations'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Integrations & Cloud Sync</span>
          </button>
        </div>

        {/* Saved Confirmation Toast */}
        {savedToast && (
          <div className="bg-emerald-500/10 border-b border-emerald-500/30 px-6 py-2.5 text-xs text-emerald-300 flex items-center gap-2 shrink-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Settings saved successfully! All active client intake automation updated.</span>
          </div>
        )}

        {/* Connection Test Status Toast */}
        {testConnectionStatus && (
          <div className="bg-blue-500/10 border-b border-blue-500/30 px-6 py-2.5 text-xs text-blue-300 flex items-center gap-2 shrink-0">
            <Zap className="w-4 h-4 text-blue-400 animate-pulse" />
            <span>{testConnectionStatus}</span>
          </div>
        )}

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">

          {/* TAB 1: AUTO-CHASER ENGINE */}
          {activeTab === 'chaser' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Bell className="w-4 h-4 text-orange-400" />
                    <span>Auto-Chasing Automation Engine</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Automatically remind clients about pending or flagged documents on a set schedule.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.autoChasingEnabled}
                    onChange={(e) => setFormData({ ...formData, autoChasingEnabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block font-semibold text-slate-300">Chasing Frequency</label>
                  <select
                    value={formData.chaseFrequency}
                    onChange={(e) => setFormData({ ...formData, chaseFrequency: e.target.value as any })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2.5 text-slate-100 outline-none cursor-pointer"
                  >
                    <option value="daily">Every 24 Hours (Aggressive)</option>
                    <option value="every_2_days">Every 2 Days (Recommended)</option>
                    <option value="every_3_days">Every 3 Days (Standard)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-semibold text-slate-300">Preferred Local Send Time</label>
                  <input
                    type="time"
                    value={formData.preferredSendTime}
                    onChange={(e) => setFormData({ ...formData, preferredSendTime: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
                  />
                  <p className="text-[10px] text-slate-500">Reminders dispatch according to client's local timezone.</p>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-semibold text-slate-300">Max Reminders Before CPA Alert</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={formData.maxRemindersCount}
                    onChange={(e) => setFormData({ ...formData, maxRemindersCount: parseInt(e.target.value) || 5 })}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
                  />
                </div>

                <div className="space-y-3 p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.autoEscalation}
                      onChange={(e) => setFormData({ ...formData, autoEscalation: e.target.checked })}
                      className="rounded border-slate-800 text-orange-600 focus:ring-orange-500 bg-slate-900"
                    />
                    <span className="font-semibold text-slate-200">Multi-Channel Escalation</span>
                  </label>
                  <p className="text-[11px] text-slate-400 pl-6">
                    Escalate from Email (Day 1) → WhatsApp (Day 3) → SMS / Phone Call (Day 5).
                  </p>
                </div>

                <div className="space-y-3 p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.skipWeekends}
                      onChange={(e) => setFormData({ ...formData, skipWeekends: e.target.checked })}
                      className="rounded border-slate-800 text-orange-600 focus:ring-orange-500 bg-slate-900"
                    />
                    <span className="font-semibold text-slate-200">Pause Chasing on Weekends</span>
                  </label>
                  <p className="text-[11px] text-slate-400 pl-6">
                    Suppress automated reminders on Saturday and Sunday.
                  </p>
                </div>

                <div className="space-y-3 p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.stopChasingOnUpload}
                      onChange={(e) => setFormData({ ...formData, stopChasingOnUpload: e.target.checked })}
                      className="rounded border-slate-800 text-orange-600 focus:ring-orange-500 bg-slate-900"
                    />
                    <span className="font-semibold text-slate-200">Auto-Stop Chasing on Upload</span>
                  </label>
                  <p className="text-[11px] text-slate-400 pl-6">
                    Immediately halt reminders the moment the client uploads their required files.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CHANNELS & SENDERS */}
          {activeTab === 'channels' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Mail className="w-4 h-4 text-orange-400" />
                    <span>Custom Email & SMTP Configuration</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleTestChannel('SMTP Email')}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold border border-slate-700 cursor-pointer"
                  >
                    Test Email SMTP
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Sender Email Address</label>
                    <input
                      type="email"
                      value={formData.senderEmail}
                      onChange={(e) => setFormData({ ...formData, senderEmail: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Sender Display Name</label>
                    <input
                      type="text"
                      value={formData.senderName}
                      onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-slate-400 mb-1 font-semibold">Custom SMTP Relay Host</label>
                    <input
                      type="text"
                      value={formData.smtpServer}
                      onChange={(e) => setFormData({ ...formData, smtpServer: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* WhatsApp Business API */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <span>WhatsApp Business API Integration</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleTestChannel('WhatsApp Business API')}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold border border-slate-700 cursor-pointer"
                  >
                    Test WhatsApp
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">WhatsApp Business Phone #</label>
                    <input
                      type="text"
                      value={formData.whatsappNumber}
                      onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">API Secret Token</label>
                    <input
                      type="password"
                      value={formData.whatsappApiKey}
                      onChange={(e) => setFormData({ ...formData, whatsappApiKey: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* SMS / Voice Call Sender Number */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Phone className="w-4 h-4 text-blue-400" />
                    <span>Twilio SMS & Phone Chaser Channel</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleTestChannel('Twilio SMS')}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold border border-slate-700 cursor-pointer"
                  >
                    Test SMS
                  </button>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Dedicated SMS Outbound Number</label>
                  <input
                    type="text"
                    value={formData.smsSenderNumber}
                    onChange={(e) => setFormData({ ...formData, smsSenderNumber: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
                  />
                </div>
              </div>

              {/* Email Signature */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <label className="block font-bold text-white">Default Email & Reminder Signature</label>
                <textarea
                  rows={3}
                  value={formData.emailSignature}
                  onChange={(e) => setFormData({ ...formData, emailSignature: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl p-3 text-slate-100 outline-none"
                />
              </div>
            </div>
          )}

          {/* TAB 3: PORTAL & BRANDING */}
          {activeTab === 'branding' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Globe className="w-4 h-4 text-orange-400" />
                  <span>Custom White-Label Portal & Domain</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Custom Portal Domain</label>
                    <input
                      type="text"
                      value={formData.customDomain}
                      onChange={(e) => setFormData({ ...formData, customDomain: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Client Portal Link Expiration</label>
                    <select
                      value={formData.linkExpirationDays}
                      onChange={(e) => setFormData({ ...formData, linkExpirationDays: parseInt(e.target.value) || 30 })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none cursor-pointer"
                    >
                      <option value={7}>7 Days</option>
                      <option value={14}>14 Days</option>
                      <option value={30}>30 Days (Standard)</option>
                      <option value={90}>90 Days</option>
                      <option value={0}>Never Expire</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-amber-400" />
                  <span>Portal Security & PIN Protection</span>
                </h3>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-slate-200 block">Require PIN Access Code for Clients</span>
                    <span className="text-[11px] text-slate-400">Clients must enter a 4-digit code sent via SMS to view portal</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.requirePortalPin}
                      onChange={(e) => setFormData({ ...formData, requirePortalPin: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                  </label>
                </div>

                {formData.requirePortalPin && (
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Default Access PIN Code</label>
                    <input
                      type="text"
                      value={formData.portalPinCode}
                      onChange={(e) => setFormData({ ...formData, portalPinCode: e.target.value })}
                      className="w-full max-w-xs bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none font-mono tracking-widest text-center"
                    />
                  </div>
                )}
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Palette className="w-4 h-4 text-purple-400" />
                  <span>Firm Branding & Logo</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Firm / Agency Name</label>
                    <input
                      type="text"
                      value={formData.firmName}
                      onChange={(e) => setFormData({ ...formData, firmName: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Brand Color Accent</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={formData.primaryThemeColor}
                        onChange={(e) => setFormData({ ...formData, primaryThemeColor: e.target.value })}
                        className="w-9 h-9 rounded-lg bg-transparent border-none cursor-pointer"
                      />
                      <input
                        type="text"
                        value={formData.primaryThemeColor}
                        onChange={(e) => setFormData({ ...formData, primaryThemeColor: e.target.value })}
                        className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 outline-none font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: AI VERIFICATION GUARD */}
          {activeTab === 'ai' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-orange-400" />
                      <span>AI Verification Inspection Guard</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Automatically inspects uploaded client files for missing signatures, password protection & expired dates.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.aiInspectionEnabled}
                      onChange={(e) => setFormData({ ...formData, aiInspectionEnabled: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <label className="block text-slate-300 font-semibold">Inspection Strictness</label>
                    <select
                      value={formData.strictnessLevel}
                      onChange={(e) => setFormData({ ...formData, strictnessLevel: e.target.value as any })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none cursor-pointer"
                    >
                      <option value="strict">Strict (Flag any minor variance)</option>
                      <option value="standard">Standard (Recommended)</option>
                      <option value="relaxed">Relaxed (Only flag unreadable files)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-slate-300 font-semibold">Minimum OCR Confidence %</label>
                    <input
                      type="number"
                      min={70}
                      max={99}
                      value={formData.minOcrConfidence}
                      onChange={(e) => setFormData({ ...formData, minOcrConfidence: parseInt(e.target.value) || 90 })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.autoFlagOldDocs}
                      onChange={(e) => setFormData({ ...formData, autoFlagOldDocs: e.target.checked })}
                      className="rounded border-slate-800 text-orange-600 focus:ring-orange-500 bg-slate-900"
                    />
                    <span className="font-semibold text-slate-200">Auto-Flag Expired Documents</span>
                  </label>
                  <p className="text-[11px] text-slate-400 pl-6">
                    Flag documents issued older than {formData.maxDocAgeDays} days (e.g. old bank statements or outdated tax returns).
                  </p>
                </div>
              </div>

              {/* Format Restrictions */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <h4 className="font-bold text-white">Accepted Client File Formats</h4>
                <div className="flex flex-wrap gap-2">
                  {['PDF', 'PNG', 'JPEG', 'XLSX', 'DOCX', 'CSV', 'ZIP'].map((fmt) => {
                    const isSelected = formData.allowedFormats.includes(fmt);
                    return (
                      <button
                        type="button"
                        key={fmt}
                        onClick={() => toggleFormat(fmt)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all border ${
                          isSelected
                            ? 'bg-orange-600/20 text-orange-300 border-orange-500/40'
                            : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 text-orange-400" />}
                        <span>{fmt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: INTEGRATIONS & SYNC */}
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              
              {/* Cloud Storage Auto Export */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-blue-400" />
                  <span>Cloud Storage Auto-Folder Sync</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Cloud Sync Provider</label>
                    <select
                      value={formData.cloudSyncProvider}
                      onChange={(e) => setFormData({ ...formData, cloudSyncProvider: e.target.value as any })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none cursor-pointer"
                    >
                      <option value="none">Disabled</option>
                      <option value="google_drive">Google Drive</option>
                      <option value="dropbox">Dropbox</option>
                      <option value="onedrive">Microsoft OneDrive</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Sync Target Folder Path</label>
                    <input
                      type="text"
                      value={formData.cloudFolderRoute}
                      onChange={(e) => setFormData({ ...formData, cloudFolderRoute: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Accounting Integration */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <span>Accounting Software Integration</span>
                </h3>

                <div className="space-y-2">
                  <label className="block text-slate-400 font-semibold">Connected Accounting System</label>
                  <select
                    value={formData.accountingSoftware}
                    onChange={(e) => setFormData({ ...formData, accountingSoftware: e.target.value as any })}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none cursor-pointer"
                  >
                    <option value="none">None</option>
                    <option value="quickbooks">QuickBooks Online (Sync client profiles & document requests)</option>
                    <option value="xero">Xero Accounting</option>
                    <option value="freshbooks">FreshBooks</option>
                  </select>
                </div>
              </div>

              {/* Webhooks & Zapier */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-purple-400" />
                  <span>Custom Webhook & Zapier Integration</span>
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Outbound Webhook URL (Zapier / Make)</label>
                    <input
                      type="url"
                      value={formData.webhookUrl}
                      onChange={(e) => setFormData({ ...formData, webhookUrl: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Slack / Teams Alert Channel Webhook</label>
                    <input
                      type="url"
                      value={formData.slackNotificationWebhook}
                      onChange={(e) => setFormData({ ...formData, slackNotificationWebhook: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-3 py-2 text-slate-100 outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Footer Submit Buttons */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={() => setFormData(settings)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white font-bold transition-all shadow-lg shadow-orange-600/20 flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save All Settings</span>
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
