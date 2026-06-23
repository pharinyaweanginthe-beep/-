import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, MessageSquare, Shield, Smile, CheckCircle, Save, BookOpen, Target, Sparkles, Server } from 'lucide-react';
import { currentUser } from '../data';

interface MyProfileEditProps {
  onProfileUpdate: (updatedProfile: typeof currentUser) => void;
  savedProfile: typeof currentUser;
  metrics: {
    totalSent: number;
    classmatesCount: number;
    activeGroups: number;
  };
}

const AVATAR_OPTIONS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuARdpUPR4DNAmT06Ek_gl7N8bOWoru-bUpxnej3PTJns01YRH6oIRwbp_EvdSV441pWSElTuwTGDejmlCtelXxncWvvl-57bpUmhGNXXGHcNU5gU5Y9xTcweyV0JADFFCtYmaD6o9FBVIPI6YD1_h5C79FtXk3CLYx0NvAKnF4V8DPvV_pn2D_4IMSTGOjc5NccD7peU-eRnF7MoA3ytCWHR7kZ1u3fLKphAaZ2RtCJcUaRa2oTBCV8Lf9voRN0cP71ys6CAt2WbBaP',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAgLdfXkWO4urVUqTQZebpaRqTZbrS3MXhYCZtdQjBf404Lx3lKZHZHKaN9m8tStR2cLJmTyYdf0598Z3ZG62Ts1Q4VYpIbgJPrk8QEQjgX9EMHFM6_WHck2r8FZmBPTFGkYAnmH96TWnw3EcSVQ4cMQxRVyUYHxgloixD0EJGm8U2TaCClB04Qtm3mKt1XKbZ792MVhzi1WarwmDvdHuW9UautGZcR5yMVEwtqBnFZOB8UnKUWXtP2xgt11PXg9mDFVZG9hL0dOZKv',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCkkpRyHZ5Kn92i9FmATU67CNlD598u96TZuaRmK3laQsd1MYuxG3jwrlxQr6mG0uXKlKWZxcysSx8Vams2flEYuPbofWNGtCYXTBFkTLD94E9VU5dg1tfrj6hjMrFF41Hz0-wg9r7YFL3fXadZg9Ti9IVZ207dtnCI2fiWpPSN__05mqqq-WlHmKULK8NG5KxhWarRL8dZqY6YpJIPl2oHJTgNMkDL9ARh5Y791eE-MdGCYCQmWeGunK7lp-v-ox5xJYmbNIzLAIzB',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCzZgCf-cFZosH3ILxPHspAjA7p-NJ5m5TVgCgzFOuCrrWzdsWBQrEbuKJL87PCja5_lsJMWjYiSowa_ZQjTMO_73kRCZ8WOt8XAfv0-Y-cSCKC4O0zjsktrwbdzkzyF3bQiczZeaUotxiOFtLvhlsamMhIX96kpArYHgumEKy0FyAlPqpG4X9BVVIjHslyePWFW52d5Nld12Djx_2Ceg2gKP24HMRtit__4-0AQt4fClRoFV10RjUSUaT-qXbJmJGYTLL25AfG80b0',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD-ns7R8uCfhdbzfO-qc4RbSpi4RbVcag-NjklFCPLwwpU_b0lFaIbQbQdJu6oYV4L3pLWhV-RE41vnCFhO0TY8MsBJhdv0nEyqff4AiZGZ1rH-jEB7Uxx6XwAjACx3qyZTYyAVzE30Pem3-Tbzsw-4n_74c-7uPgyxLl-w7cGeYc0wPYyUdd8os_xyloOVkMhDPx7K4G7P6C1HNJqnMoLirI46AjsuZluVrAIY8cf9_-Yq5ZbmVH2C3_2Pdr78boVYihRHuEGgG2G7'
];

export default function MyProfileEdit({ onProfileUpdate, savedProfile, metrics }: MyProfileEditProps) {
  const [name, setName] = useState(savedProfile.name);
  const [major, setMajor] = useState(savedProfile.major);
  const [email, setEmail] = useState(savedProfile.email);
  const [bio, setBio] = useState(savedProfile.bio);
  const [avatar, setAvatar] = useState(savedProfile.avatar);
  const [status, setStatus] = useState(savedProfile.status);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProfileUpdate({
      ...savedProfile,
      name,
      major,
      email,
      bio,
      avatar,
      status
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-surface rounded-xl p-3 text-center sm:p-4 hover:border-white/10 transition-colors">
          <div className="text-xl sm:text-2xl font-bold font-mono text-primary-custom">
            {metrics.totalSent}
          </div>
          <div className="text-[10px] sm:text-xs text-slate-400 font-medium">ข้อความที่ส่ง</div>
        </div>
        <div className="glass-surface rounded-xl p-3 text-center sm:p-4 hover:border-white/10 transition-colors">
          <div className="text-xl sm:text-2xl font-bold font-mono text-indigo-300">
            {metrics.classmatesCount}
          </div>
          <div className="text-[10px] sm:text-xs text-slate-400 font-medium font-sans">เพื่อนร่วมชั้น</div>
        </div>
        <div className="glass-surface rounded-xl p-3 text-center sm:p-4 hover:border-white/10 transition-colors">
          <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">
            {metrics.activeGroups}
          </div>
          <div className="text-[10px] sm:text-xs text-slate-400 font-medium">กลุ่มเรียน</div>
        </div>
      </div>

      <div className="glass-surface rounded-2xl p-6 relative overflow-hidden border border-white/10 shadow-lg">
        <h3 className="font-bold text-white text-lg flex items-center gap-2 mb-4">
          <User size={18} className="text-primary-custom" />
          แก้ไขโปรไฟล์ของฉัน
        </h3>

        <form onSubmit={handleSubmit} className="space-y-5 relative">
          {/* Avatar selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-350 uppercase tracking-widest mb-2.5">
              เลือกรูปประจำตัวของคุณ
            </label>
            <div className="flex flex-wrap items-center gap-3">
              {AVATAR_OPTIONS.map((opt, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setAvatar(opt)}
                  className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all relative ${
                    avatar === opt
                      ? 'border-primary-custom scale-110 shadow-lg shadow-primary-custom/20 ring-2 ring-primary-custom/20'
                      : 'border-white/10 hover:border-white/30 hover:scale-105'
                  }`}
                >
                  <img src={opt} alt="Avatar profile option" className="w-full h-full object-cover" />
                  {avatar === opt && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-primary-custom text-slate-900 flex items-center justify-center p-0.5 shadow-sm">
                      <CheckCircle size={10} className="stroke-[3]" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Form fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-350 uppercase tracking-widest mb-1">
                ชื่อ-นามสกุล / Nickname
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom placeholder-slate-500"
                placeholder="ป้อนชื่อและนามสกุลของคุณ"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-350 uppercase tracking-widest mb-1">
                สาขาวิชา / Major
              </label>
              <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                required
                className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom placeholder-slate-500"
                placeholder="เช่น Software Engineering"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-350 uppercase tracking-widest mb-1">
                อีเมลติดต่อ / Contact Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom placeholder-slate-500 font-mono"
                placeholder="your.email@university.ac.th"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-350 uppercase tracking-widest mb-1">
                สถานะการเข้าใช้งาน
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom"
              >
                <option value="online">🟢 Online (พร้อมคุย)</option>
                <option value="busy">🔴 Busy (กำลังทำงาน)</option>
                <option value="offline">⚪ Offline (ปิดออฟไลน์)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-350 uppercase tracking-widest mb-1">
              แนะนำตัวสั้นๆ / Bio
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full bg-slate-950/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom placeholder-slate-500 resize-none"
              placeholder="บอกสไตล์การเรียนหรือความสนใจของคุณสักนิด..."
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 text-slate-400">
              <Shield size={14} className="text-emerald-400" />
              <span className="text-xs">บันทึกข้อมูลในบราวเซอร์ทันที (Local Mode)</span>
            </div>

            <button
              type="submit"
              className="py-2.5 px-5 rounded-xl bg-primary-custom text-on-primary-custom font-semibold text-sm flex items-center gap-2 hover:opacity-90 active:scale-95 transition-all outline-none cursor-pointer"
              id="btn-save-profile"
            >
              <Save size={16} />
              บันทึกการเปลี่ยนแปลง
            </button>
          </div>
        </form>

        {savedSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-6 left-6 right-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-4 py-3 rounded-xl flex items-center gap-2.5 shadow-md pointer-events-none"
          >
            <CheckCircle size={18} className="text-emerald-400" />
            <div className="text-sm font-medium">บันทึกประวัติโปรไฟล์เรียบร้อยแล้ว! ข้อมูลแชทของคุณจะอัปเดตทันที</div>
          </motion.div>
        )}
      </div>

      {/* Dynamic Student Cards preview stats summary */}
      <div className="glass-surface rounded-2xl p-6 border border-white/10 relative overflow-hidden">
        <h4 className="font-bold text-white text-sm mb-3 uppercase tracking-wider flex items-center gap-1.5">
          <Target size={16} className="text-primary-custom" />
          ประสิทธิภาพการเรียนของกลุ่ม / Class Activity Analytics
        </h4>
        <div className="space-y-3 font-sans">
          <div className="p-3 bg-slate-950/20 rounded-xl border border-white/5">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
              <span>ความเข้าใจรวมในบทเรียน (React & Web Technology)</span>
              <span className="font-mono font-semibold text-emerald-400">88% (ดีเยี่ยม)</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-2">
              <div className="bg-emerald-400 h-2 rounded-full" style={{ width: '88%' }} />
            </div>
          </div>
          <div className="p-3 bg-slate-950/20 rounded-xl border border-white/5">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
              <span>งานกลุ่ม & โครงการเชิงพาณิชย์ (UI Layout & DB Design)</span>
              <span className="font-mono font-semibold text-indigo-300">72%</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-2">
              <div className="bg-indigo-400 h-2 rounded-full" style={{ width: '72%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
