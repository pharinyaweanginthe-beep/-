import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, BookOpen, Star, Sparkles, MessageSquare, Calendar, UserPlus, UserCheck } from 'lucide-react';
import { Student } from '../types';

interface StudentProfileModalProps {
  student: Student | null;
  onClose: () => void;
  onStartChat: (student: Student) => void;
  isFriend: boolean;
  onToggleFriend: (student: Student) => void;
}

export default function StudentProfileModal({ student, onClose, onStartChat, isFriend, onToggleFriend }: StudentProfileModalProps) {
  if (!student) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop glass overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative max-w-lg w-full overflow-hidden rounded-2xl glass-surface p-6 sm:p-8 z-10 border border-white/20 shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(23, 31, 51, 0.95) 0%, rgba(11, 19, 38, 0.98) 100%)'
          }}
        >
          {/* Close button icon */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
            id="btn-close-modal"
          >
            <X size={20} />
          </button>

          {/* Top Header section */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6">
            <div className="relative">
              <img
                src={student.avatar}
                alt={student.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-full object-cover border-2 border-primary-custom/40 shadow-lg"
              />
              <span
                className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-slate-900 ${
                  student.status === 'online'
                    ? 'bg-green-500'
                    : student.status === 'busy'
                    ? 'bg-red-500'
                    : 'bg-slate-500'
                }`}
              />
            </div>

            <div className="text-center sm:text-left mt-2 sm:mt-0">
              <span className="px-2.5 py-0.5 rounded-full bg-primary-custom/15 text-primary-custom text-xs font-semibold uppercase tracking-wider">
                {student.major}
              </span>
              <h3 className="text-2xl font-bold text-white mt-1.5">{student.name}</h3>
              <p className="text-sm font-mono text-slate-400">ID: {student.studentId}</p>

              <div className="mt-2 flex items-center justify-center sm:justify-start gap-2">
                <span className="flex items-center gap-1.5 text-xs text-slate-300">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      student.status === 'online'
                        ? 'bg-green-400'
                        : student.status === 'busy'
                        ? 'bg-red-400'
                        : 'bg-slate-400'
                    }`}
                  />
                  {student.status === 'online' ? 'Online Now' : student.status === 'busy' ? 'Busy' : 'Away'}
                </span>
              </div>
            </div>
          </div>

          {/* Biography */}
          <div className="mb-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
              <BookOpen size={14} className="text-primary-custom" />
              แนะนำตัว / Bio
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed glass-surface rounded-xl p-4 bg-slate-900/40">
              {student.bio || 'ไม่มีข้อมูลแนะนำตัวในขณะนี้'}
            </p>
          </div>

          {/* Quick info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                <Mail size={14} className="text-primary-custom" />
                อีเมลติดต่อ
              </h4>
              <p className="text-slate-200 text-xs font-mono break-all hover:underline select-all bg-slate-900/30 p-2 rounded-lg">
                {student.email}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                <Calendar size={14} className="text-primary-custom" />
                สถานะการศึกษา
              </h4>
              <p className="text-slate-200 text-xs bg-slate-900/30 p-2 rounded-lg">
                นักศึกษาปกติ (ปี 3)
              </p>
            </div>
          </div>

          {/* Skills and tools */}
          <div className="mb-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
              <Star size={14} className="text-primary-custom" />
              ทักษะเชิงลึก / Skills
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {student.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 text-xs rounded-lg bg-slate-800 text-slate-200 border border-slate-700/50 flex items-center gap-1"
                >
                  <Sparkles size={11} className="text-indigo-400" />
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className="mb-8">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
              <Sparkles size={14} className="text-primary-custom" />
              ความสนใจ / Interests
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {student.interests.map((interest, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 text-xs rounded-lg bg-indigo-950/40 text-indigo-200 border border-indigo-900/40"
                >
                  #{interest}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Action items */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onToggleFriend(student);
              }}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md cursor-pointer ${
                isFriend
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30'
                  : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
              }`}
            >
              {isFriend ? <UserCheck size={16} /> : <UserPlus size={16} />}
              {isFriend ? 'เป็นเพื่อนแล้ว' : 'เพิ่มเพื่อน'}
            </button>
            <button
              onClick={() => {
                onStartChat(student);
                onClose();
              }}
              className="flex-1 py-3 px-4 rounded-xl bg-primary-custom text-on-primary-custom font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-md cursor-pointer"
              id={`btn-modal-chat-${student.id}`}
            >
              <MessageSquare size={16} />
              ส่งข้อความในแชท
            </button>
            <button
              onClick={onClose}
              className="px-5 py-3 rounded-xl bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-sm font-medium transition-colors cursor-pointer"
              id="btn-modal-close"
            >
              ย้อนกลับ
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
