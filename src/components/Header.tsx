import { useState } from 'react';
import { Search, Bell, Settings, Circle, Sparkles, HelpCircle, LogOut, User } from 'lucide-react';
import { currentUser } from '../data';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  savedProfile: typeof currentUser;
  onProfileClick: () => void;
  onLogout: () => void;
  activeNotificationsCount: number;
  onClearNotifications: () => void;
}

export default function Header({
  searchQuery,
  setSearchQuery,
  savedProfile,
  onProfileClick,
  onLogout,
  activeNotificationsCount,
  onClearNotifications
}: HeaderProps) {
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const [showSettingsTooltip, setShowSettingsTooltip] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);


  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-8 py-3.5 bg-slate-950/70 backdrop-blur-md border-b border-white/10 shadow-sm">
      {/* Branding Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-container to-indigo-400 flex items-center justify-center text-white font-black text-sm">
          C
        </div>
        <h1 className="font-sans text-lg font-bold text-primary-custom tracking-tight md:text-xl selection:bg-primary-custom selection:text-slate-950">
          Classmate Connect
        </h1>
      </div>

      {/* Global Interactive Search Bar */}
      <div className="hidden md:flex flex-1 max-w-lg mx-6 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-900/60 border border-white/10 rounded-full pl-11 pr-4 py-2 text-sm text-white focus:outline-none focus:border-primary-custom focus:ring-1 focus:ring-primary-custom placeholder-slate-400 transition-all font-sans"
          placeholder="ค้นหาเพื่อนร่วมชั้น หรือสาขาวิชาเรียน..."
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
          >
            ล้างค้นหา
          </button>
        )}
      </div>

      {/* Action items and Profile entry */}
      <div className="flex items-center gap-3">
        {/* Help tooltip */}
        <button
          onClick={() => alert(`ยินดีต้อนรับสู่ Classmate Connect! 🌟\n- คุณสามารถติดต่อและแชทหาเพื่อนๆ คลาสมหาลัยได้ทันที\n- สามารถค้นหาเพื่อนด้วย ID, ชื่อ หรือ Major ทางช่องค้นหาด้านบน\n- สามารถแก้ไขข้อมูลโปรไฟล์ วีระชัย ด้านขวาสุด และเลือกรูปเท่ๆ ได้ตามใจชอบเลยนะ`)}
          title="ข้อมูลช่วยเหลือ"
          className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all active:scale-95"
        >
          <HelpCircle size={18} />
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotificationDropdown(!showNotificationDropdown);
              if (activeNotificationsCount > 0 && showNotificationDropdown) {
                onClearNotifications();
              }
            }}
            className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all active:scale-95 relative"
            id="btn-notifications"
          >
            <Bell size={18} />
            {activeNotificationsCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary-custom animate-ping" />
            )}
            {activeNotificationsCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary-custom" />
            )}
          </button>

          {showNotificationDropdown && (
            <div className="absolute right-0 mt-2.5 w-64 rounded-xl glass-surface p-3.5 z-40 border border-white/10 shadow-2xl text-slate-200 text-xs font-sans bg-slate-900/95">
              <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2 font-semibold">
                <span>การแจ้งเตือนล่าสุด</span>
                {activeNotificationsCount > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onClearNotifications();
                      setShowNotificationDropdown(false);
                    }}
                    className="text-[10px] text-primary-custom hover:underline"
                  >
                    ล้างทั้งหมด
                  </button>
                )}
              </div>
              {activeNotificationsCount > 0 ? (
                <div className="space-y-2">
                  <div className="flex gap-2 items-start p-1.5 hover:bg-white/5 rounded-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-custom mt-1.5" />
                    <div>
                      <p className="font-medium text-slate-200">มีข้อความใหม่จากห้องสนทนากลุ่ม</p>
                      <p className="text-[10px] text-slate-400">เมื่อสักครู่ที่ผ่านมา</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4 text-slate-400">
                  ไม่มีรายการแจ้งเตือนใหม่ในขณะนี้
                </div>
              )}
            </div>
          )}
        </div>

        {/* Global settings */}
        <div className="relative">
          <button
            onClick={() => setShowSettingsTooltip(!showSettingsTooltip)}
            className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all active:scale-95"
            id="btn-global-settings"
          >
            <Settings size={18} />
          </button>

          {showSettingsTooltip && (
            <div className="absolute right-0 mt-2.5 w-56 rounded-xl glass-surface p-3.5 z-40 border border-white/10 shadow-2xl text-slate-200 text-xs font-sans bg-slate-900/95">
              <p className="font-semibold text-white mb-2">ตั้งค่าความเป็นส่วนตัว</p>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span>เสียงแจ้งเตือนระบบ</span>
                  <input type="checkbox" defaultChecked className="rounded bg-slate-800 border-none text-primary-custom focus:ring-0" />
                </div>
                <div className="flex items-center justify-between">
                  <span>สถานะการเข้าร่วมห้อง</span>
                  <span className="font-mono text-[10px] text-emerald-400">แชร์สาธารณะ</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Current User Custom Profile Avatar and quick specs */}
        <div className="relative">
          <button
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="flex items-center gap-2 pl-1.5 pr-1 py-1 rounded-full hover:bg-white/5 border border-white/5 hover:border-white/10 transition-all text-left"
            id="btn-nav-profile"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-primary-custom/40">
              <img
                src={savedProfile.avatar}
                alt={savedProfile.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Online status indicator */}
              <span
                className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border border-slate-900 ${
                  savedProfile.status === 'online'
                    ? 'bg-green-500'
                    : savedProfile.status === 'busy'
                    ? 'bg-red-500'
                    : 'bg-slate-400'
                }`}
              />
            </div>
            <div className="hidden sm:block pr-1">
              <div className="text-xs font-semibold text-white truncate max-w-[80px]">{savedProfile.name}</div>
              <div className="text-[9px] text-slate-400 font-mono">ID: {savedProfile.studentId}</div>
            </div>
          </button>

          {showProfileDropdown && (
            <div className="absolute right-0 mt-2.5 w-48 rounded-xl glass-surface p-2 z-40 border border-white/10 shadow-2xl text-slate-200 text-xs font-sans bg-slate-900/95">
              <button
                onClick={() => {
                  onProfileClick();
                  setShowProfileDropdown(false);
                }}
                className="w-full text-left p-2 hover:bg-white/5 rounded-lg transition-all flex items-center gap-2"
              >
                <User size={14} className="text-indigo-400" />
                <span>ดู / แก้ไขโปรไฟล์</span>
              </button>
              <button
                onClick={() => {
                  onLogout();
                  setShowProfileDropdown(false);
                }}
                className="w-full text-left p-2 hover:bg-red-500/10 text-red-400 hover:text-red-300 rounded-lg transition-all flex items-center gap-2 border-t border-white/5 mt-1"
              >
                <LogOut size={14} />
                <span>ออกจากระบบ</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
