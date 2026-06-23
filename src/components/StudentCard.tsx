import React from 'react';
import { motion } from 'motion/react';
import { User, MessageSquare, UserPlus, UserCheck } from 'lucide-react';
import { Student } from '../types';

interface StudentCardProps {
  key?: React.Key | null | undefined;
  student: Student;
  onViewProfile: (student: Student) => void;
  onStartChat: (student: Student) => void;
  isChattingWithThisStudent: boolean;
  isFriend: boolean;
  onToggleFriend: (student: Student) => void;
}

export default function StudentCard({
  student,
  onViewProfile,
  onStartChat,
  isChattingWithThisStudent,
  isFriend,
  onToggleFriend
}: StudentCardProps): React.JSX.Element {
  const isOnline = student.status === 'online';
  const isBusy = student.status === 'busy';


  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className={`glass-surface glass-surface-hover rounded-xl p-4 transition-all duration-300 border ${
        isChattingWithThisStudent
          ? 'border-primary-custom ring-1 ring-primary-custom/40 bg-indigo-950/20'
          : 'border-white/10'
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-4 min-w-0 flex-1">
          <div className="relative shrink-0">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-900 border border-white/10">
              <img
                src={student.avatar}
                alt={student.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Active indicator dot */}
            <span
              className={`absolute bottom-0 right-0 w-3.5 h-3.5 border-2 border-slate-950 rounded-full ${
                isOnline ? 'bg-green-500' : isBusy ? 'bg-red-500' : 'bg-slate-500'
              }`}
            />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-white truncate font-sans">{student.name}</h3>
            <p className="text-xs font-mono text-slate-400">ID: {student.studentId}</p>

            <div className="flex items-center gap-1.5 mt-1">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isOnline ? 'bg-green-400' : isBusy ? 'bg-red-400' : 'bg-slate-400'
                }`}
              />
              <span
                className={`text-[11px] font-medium uppercase tracking-wider ${
                  isOnline ? 'text-green-400' : isBusy ? 'text-red-400' : 'text-slate-400'
                }`}
              >
                {isOnline ? 'Online' : isBusy ? 'Busy' : 'Offline'}
              </span>
            </div>
          </div>
        </div>

        {/* Friend Action Button */}
        <button
          onClick={() => onToggleFriend(student)}
          className={`p-1.5 rounded-lg border transition-all active:scale-95 cursor-pointer shrink-0 ${
            isFriend
              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25'
              : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
          }`}
          title={isFriend ? 'เลิกเป็นเพื่อน' : 'เพิ่มเพื่อน'}
        >
          {isFriend ? <UserCheck size={14} /> : <UserPlus size={14} />}
        </button>
      </div>


      {/* Buttons */}
      <div className="grid grid-cols-2 gap-2 font-sans">
        <button
          onClick={() => onViewProfile(student)}
          className="py-1.5 px-3 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-200 hover:bg-white/10 active:bg-white/15 transition-all text-center font-medium"
          id={`btn-profile-${student.id}`}
        >
          ดูโปรไฟล์
        </button>
        <button
          onClick={() => onStartChat(student)}
          className={`py-1.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer ${
            isChattingWithThisStudent
              ? 'bg-primary-custom text-on-primary-custom hover:opacity-90'
              : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
          }`}
          id={`btn-chat-${student.id}`}
        >
          <MessageSquare size={13} />
          แชท
        </button>
      </div>
    </motion.div>
  );
}
