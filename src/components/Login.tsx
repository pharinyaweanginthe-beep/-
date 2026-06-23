import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, UserPlus, Lock, User, Mail, BookOpen, Sparkles, AlertCircle } from 'lucide-react';
import { Student } from '../types';

interface LoginProps {
  students: Student[];
  onLogin: (student: Student) => void;
  onRegister: (newStudent: Student) => void;
}

export default function Login({ students, onLogin, onRegister }: LoginProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  // Login states
  const [loginStudentId, setLoginStudentId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Registration states
  const [regName, setRegName] = useState('');
  const [regStudentId, setRegStudentId] = useState('');
  const [regMajor, setRegMajor] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regBio, setRegBio] = useState('');
  const [regSkills, setRegSkills] = useState('');
  const [regInterests, setRegInterests] = useState('');
  const [regAvatar, setRegAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop');

  const avatarOptions = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&fit=crop',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&h=256&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&fit=crop'
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!loginStudentId) {
      setError('กรุณากรอกรหัสประจำตัวนักศึกษา');
      return;
    }

    // Find student by ID
    const found = students.find((s) => s.studentId === loginStudentId);
    if (!found) {
      setError('ไม่พบรหัสนักศึกษานี้ในระบบ');
      return;
    }

    // If it has a password, verify it
    if (found.password && found.password !== loginPassword) {
      setError('รหัสผ่านไม่ถูกต้อง');
      return;
    }

    onLogin(found);
  };

  const handleQuickLogin = (student: Student) => {
    onLogin(student);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!regName || !regStudentId || !regMajor || !regEmail || !regPassword) {
      setError('กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน');
      return;
    }

    if (students.some((s) => s.studentId === regStudentId)) {
      setError('รหัสนักศึกษานี้มีอยู่ในระบบแล้ว');
      return;
    }

    const newStudent: Student = {
      id: 'student_' + Date.now(),
      studentId: regStudentId,
      name: regName,
      avatar: regAvatar,
      status: 'online',
      bio: regBio || 'ไม่มีข้อมูลแนะนำตัวในขณะนี้',
      major: regMajor,
      email: regEmail,
      interests: regInterests ? regInterests.split(',').map((x) => x.trim()).filter(Boolean) : ['Study'],
      skills: regSkills ? regSkills.split(',').map((x) => x.trim()).filter(Boolean) : ['Learning'],
      password: regPassword
    };

    onRegister(newStudent);
  };

  return (
    <div className="min-h-screen relative bg-[#0b1326] text-[#dae2fd] flex items-center justify-center p-4 overflow-y-auto font-sans">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="orb w-[400px] h-[400px] bg-indigo-500/10 top-[-100px] left-[-100px] animate-pulse" />
        <div className="orb w-[400px] h-[400px] bg-pink-500/5 bottom-[-100px] right-[-100px]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-8 my-8">
        
        {/* Left Side: Branding Banner */}
        <div className="md:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl glass-surface border border-white/10 bg-slate-950/40">
          <div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-400 flex items-center justify-center text-white font-black text-xl mb-6 shadow-lg">
              C
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight bg-clip-text bg-gradient-to-r from-white to-slate-300">
              Classmate Connect
            </h1>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              เชื่อมต่อ แลกเปลี่ยนความรู้ และเรียนรู้ไปพร้อมกับเพื่อนร่วมคลาสของคุณ
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-3">
              <Sparkles size={14} className="text-indigo-400" />
              ทางลัดเข้าสู่ระบบ (Demo Quick Login)
            </h3>
            <div className="space-y-2">
              {students.slice(0, 3).map((std) => (
                <button
                  key={std.id}
                  onClick={() => handleQuickLogin(std)}
                  className="w-full flex items-center gap-3 p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all text-left group"
                >
                  <img
                    src={std.avatar}
                    alt={std.name}
                    className="w-8 h-8 rounded-full object-cover border border-white/10"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-white group-hover:text-primary-custom transition-colors">
                      {std.name}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono truncate">
                      {std.major}
                    </div>
                  </div>
                  <span className="text-[10px] text-primary-custom font-semibold opacity-0 group-hover:opacity-100 transition-opacity pr-2">
                    เข้าสู่ระบบ &rarr;
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="md:col-span-7 rounded-2xl glass-surface border border-white/15 p-6 sm:p-8 bg-gradient-to-br from-slate-900/90 to-[#0b1328]/95 shadow-2xl">
          <div className="flex border-b border-white/10 mb-6">
            <button
              onClick={() => {
                setIsRegistering(false);
                setError('');
              }}
              className={`flex-1 pb-3 text-center text-sm font-semibold transition-all border-b-2 flex justify-center items-center gap-2 ${
                !isRegistering ? 'border-primary-custom text-white' : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <LogIn size={16} />
              เข้าสู่ระบบ
            </button>
            <button
              onClick={() => {
                setIsRegistering(true);
                setError('');
              }}
              className={`flex-1 pb-3 text-center text-sm font-semibold transition-all border-b-2 flex justify-center items-center gap-2 ${
                isRegistering ? 'border-primary-custom text-white' : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <UserPlus size={16} />
              สมัครใช้งานใหม่
            </button>
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-red-300 text-xs flex items-center gap-2"
              >
                <AlertCircle size={14} className="text-red-400 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {!isRegistering ? (
            // Login Form
            <form onSubmit={handleLoginSubmit} className="space-y-4 font-sans">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  รหัสประจำตัวนักศึกษา (Student ID) *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                  <input
                    type="text"
                    required
                    value={loginStudentId}
                    onChange={(e) => setLoginStudentId(e.target.value)}
                    className="w-full bg-slate-950/50 border border-white/15 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom transition-all"
                    placeholder="เช่น 12345 หรือ 12399"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  รหัสผ่าน (Password)
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-slate-950/50 border border-white/15 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom transition-all"
                    placeholder="ใส่รหัสผ่าน (หากมี)"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-xl bg-primary-custom text-on-primary-custom font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all shadow-lg cursor-pointer"
              >
                <LogIn size={16} />
                เข้าสู่ระบบ
              </button>
            </form>
          ) : (
            // Register Form
            <form onSubmit={handleRegisterSubmit} className="space-y-4 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    ชื่อ-นามสกุล *
                  </label>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full bg-slate-950/50 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom transition-all"
                    placeholder="เช่น นายกิตติพงษ์ ใจงาม"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    รหัสนักศึกษา (Student ID) *
                  </label>
                  <input
                    type="text"
                    required
                    value={regStudentId}
                    onChange={(e) => setRegStudentId(e.target.value)}
                    className="w-full bg-slate-950/50 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom transition-all"
                    placeholder="เช่น 12388"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    สาขาวิชา / Major *
                  </label>
                  <input
                    type="text"
                    required
                    value={regMajor}
                    onChange={(e) => setRegMajor(e.target.value)}
                    className="w-full bg-slate-950/50 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom transition-all"
                    placeholder="เช่น Computer Science"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    อีเมลติดต่อ *
                  </label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full bg-slate-950/50 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom transition-all"
                    placeholder="yourname@student.ac.th"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  รหัสผ่านสำหรับล็อกอินคราวหลัง *
                </label>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full bg-slate-950/50 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom transition-all"
                  placeholder="รหัสผ่านเข้าใช้งาน"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  รูปประจำตัว (Avatar)
                </label>
                <div className="flex gap-3 mb-2">
                  {avatarOptions.map((url, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setRegAvatar(url)}
                      className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${
                        regAvatar === url ? 'border-primary-custom scale-105' : 'border-transparent opacity-60'
                      }`}
                    >
                      <img src={url} alt="avatar option" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  ประวัติย่อ / Bio
                </label>
                <textarea
                  value={regBio}
                  onChange={(e) => setRegBio(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-950/50 border border-white/15 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom transition-all"
                  placeholder="เล่าประวัติย่อๆ ของคุณ..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    ทักษะเชิงลึก (คั่นด้วยจุลภาค `,`)
                  </label>
                  <input
                    type="text"
                    value={regSkills}
                    onChange={(e) => setRegSkills(e.target.value)}
                    className="w-full bg-slate-950/50 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom transition-all"
                    placeholder="เช่น React, Python, Figma"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    ความสนใจ (คั่นด้วยจุลภาค `,`)
                  </label>
                  <input
                    type="text"
                    value={regInterests}
                    onChange={(e) => setRegInterests(e.target.value)}
                    className="w-full bg-slate-950/50 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom transition-all"
                    placeholder="เช่น AI, Design, Coffee"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 py-3 rounded-xl bg-primary-custom text-on-primary-custom font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all shadow-lg cursor-pointer"
              >
                <UserPlus size={16} />
                สมัครสมาชิกและเข้าสู่ระบบ
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
