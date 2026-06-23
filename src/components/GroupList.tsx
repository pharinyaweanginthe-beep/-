import { motion } from 'motion/react';
import { Users, Tag, ChevronRight, BookOpen, Layers } from 'lucide-react';
import { StudyGroup } from '../types';

interface GroupListProps {
  groups: StudyGroup[];
  onSelectGroup: (groupId: string) => void;
  selectedGroupId: string;
}

export default function GroupList({ groups, onSelectGroup, selectedGroupId }: GroupListProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white tracking-wide text-lg flex items-center gap-2">
          <Layers size={18} className="text-primary-custom" />
          กลุ่มติวสอบและวิชาเรียน
        </h3>
        <span className="px-2.5 py-0.5 rounded-full bg-indigo-505/10 bg-indigo-950/40 text-indigo-300 text-xs font-semibold border border-indigo-900/30">
          {groups.length} กลุ่มอิสระ
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
        {groups.map((group, index) => {
          const isSelected = selectedGroupId === group.id;
          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`glass-surface rounded-xl p-5 transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                isSelected
                  ? 'border-primary-custom/60 ring-1 ring-primary-custom/40 bg-indigo-950/20'
                  : 'hover:border-white/20'
              }`}
              onClick={() => onSelectGroup(group.id)}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-custom/5 rounded-full blur-2xl pointer-events-none group-hover:bg-primary-custom/10 transition-colors" />

              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-medium text-primary-custom bg-primary-custom/15 px-2 py-0.5 rounded-md">
                    {group.subjectCode}
                  </span>
                  <h4 className="text-base font-bold text-white mt-1 group-hover:text-primary-custom transition-colors">
                    {group.name}
                  </h4>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-300 font-medium bg-slate-900/30 px-2.5 py-1 rounded-full">
                  <Users size={12} className="text-slate-400" />
                  {group.memberCount} คน
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed max-w-[90%] mb-4">
                {group.description}
              </p>

              <div className="flex items-center justify-between mt-2 pt-3 border-t border-white/5">
                <div className="flex flex-wrap gap-1.5">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[11px] rounded-md bg-slate-800/60 text-slate-300 border border-slate-700/30 flex items-center gap-1"
                    >
                      <Tag size={10} className="text-indigo-400" />
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1 text-xs text-indigo-300 group-hover:text-primary-custom transition-colors">
                  <span>เข้ากลุ่ม</span>
                  <ChevronRight size={14} className="transform group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
