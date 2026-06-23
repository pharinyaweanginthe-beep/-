import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  MessageSquare,
  Layers,
  User,
  Sparkles,
  ArrowLeft,
  Volume2,
  VolumeX,
  Volume2 as SoundOnIcon,
  HelpCircle
} from 'lucide-react';

import Header from './components/Header';
import StudentCard from './components/StudentCard';
import StudentProfileModal from './components/StudentProfileModal';
import ChatPanel from './components/ChatPanel';
import GroupList from './components/GroupList';
import MyProfileEdit from './components/MyProfileEdit';
import Login from './components/Login';

import { currentUser, defaultStudents, defaultGroups, defaultMessages, getSimulationReply } from './data';
import { Student, Message } from './types';

export default function App() {
  // Saved profile configuration
  const [savedProfile, setSavedProfile] = useState<Student>(() => {
    const local = localStorage.getItem('classmate_profile');
    return local ? JSON.parse(local) : currentUser;
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('classmate_is_logged_in') === 'true';
  });

  const [friends, setFriends] = useState<string[]>([]);

  // Sync friends list per active student profile
  useEffect(() => {
    if (savedProfile?.id) {
      const local = localStorage.getItem(`classmate_friends_${savedProfile.id}`);
      setFriends(local ? JSON.parse(local) : []);
    }
  }, [savedProfile?.id]);

  useEffect(() => {
    if (savedProfile?.id) {
      localStorage.setItem(`classmate_friends_${savedProfile.id}`, JSON.stringify(friends));
    }
  }, [friends, savedProfile?.id]);

  // Active UI states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'directory' | 'messages' | 'groups' | 'profile'>('messages');
  const [directoryTab, setDirectoryTab] = useState<'all' | 'friends'>('all');
  const [selectedGroupId, setSelectedGroupId] = useState('group'); // "group" or "group_it" etc
  const [activeChatPartner, setActiveChatPartner] = useState<Student | undefined>(undefined);
  const [notificationsCount, setNotificationsCount] = useState(2);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Student list with local statuses
  const [students, setStudents] = useState<Student[]>(() => {
    const local = localStorage.getItem('classmate_students');
    return local ? JSON.parse(local) : defaultStudents;
  });

  // Conversation logs
  const [messages, setMessages] = useState<Message[]>(() => {
    const local = localStorage.getItem('classmate_messages');
    return local ? JSON.parse(local) : defaultMessages;
  });

  // Modal inspection target
  const [selectedStudentForModal, setSelectedStudentForModal] = useState<Student | null>(null);

  // Typing status text (simulation)
  const [typingStatus, setTypingStatus] = useState('3 คนกำลังพิมพ์...');

  // Show all classmates expansion toggle
  const [showAllClassmates, setShowAllClassmates] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('classmate_profile', JSON.stringify(savedProfile));
  }, [savedProfile]);

  useEffect(() => {
    localStorage.setItem('classmate_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('classmate_messages', JSON.stringify(messages));
  }, [messages]);

  // Clean room typing simulation randomly to make it look alive
  useEffect(() => {
    if (activeChatPartner) {
      setTypingStatus('');
      return;
    }
    const typingOptions = [
      'สมชาย กำลังพิมพ์...',
      'สมชาย และ ณัฐพงษ์ กำลังพิมพ์...',
      '3 คนกำลังพิมพ์...',
      'สมหญิง และ อนุมัติ กำลังพิมพ์...',
      ''
    ];
    const interval = setInterval(() => {
      const idx = Math.floor(Math.random() * typingOptions.length);
      setTypingStatus(typingOptions[idx]);
    }, 15000);

    return () => clearInterval(interval);
  }, [activeChatPartner]);

  // Synthetic sound generator on receiving classmate replies
  const playChirpSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(784, ctx.currentTime + 0.08); // G5
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    } catch (e) {
      console.log('AudioContext initialization failed or gesture-bounded');
    }
  };

  // Profile Modification triggers
  const handleProfileUpdate = (updated: typeof currentUser) => {
    setSavedProfile(updated);
  };

  // Launch chat partner
  const handleStartChatWithPartner = (partner: Student) => {
    setActiveChatPartner(partner);
    setSelectedGroupId(partner.id);
    setActiveTab('messages'); // go to messages panel on mobile
  };

  const handleStartGroupChat = (groupId: string) => {
    setActiveChatPartner(undefined);
    setSelectedGroupId(groupId);
    setActiveTab('messages');
  };

  // Message dispatcher
  const handleSendMessage = (text: string) => {
    const timestamp = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).toUpperCase();

    const newMsg: Message = {
      id: 'm_user_' + Date.now(),
      chatId: activeChatPartner ? activeChatPartner.id : selectedGroupId,
      senderId: 'me',
      senderName: savedProfile.name,
      senderAvatar: savedProfile.avatar,
      text: text,
      timestamp: timestamp
    };

    setMessages((prev) => [...prev, newMsg]);

    // Setup micro simulated typer response
    const responderId = activeChatPartner ? activeChatPartner.id : 'somchai';
    const responder = students.find((s) => s.id === responderId) || students[0];

    setTypingStatus(`${responder.name} กำลังพิมพ์...`);

    setTimeout(() => {
      // Simulate classmate's answer
      const replyText = getSimulationReply(responderId);
      const replyTime = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).toUpperCase();

      const simulatedResponse: Message = {
        id: 'm_reply_' + Date.now(),
        chatId: activeChatPartner ? activeChatPartner.id : selectedGroupId,
        senderId: responder.id,
        senderName: responder.name,
        senderAvatar: responder.avatar,
        text: replyText,
        timestamp: replyTime
      };

      setMessages((prev) => [...prev, simulatedResponse]);
      setNotificationsCount((prev) => prev + 1);
      playChirpSound();

      // Clear typing status
      if (activeChatPartner) {
        setTypingStatus('');
      } else {
        setTypingStatus('3 คนกำลังพิมพ์...');
      }
    }, 1800 + Math.random() * 800);
  };

  // Simulated live study call launcher
  const activeVoiceCall = () => {
    playChirpSound();
  };

  // Toggle friend status helper
  const handleToggleFriend = (student: Student) => {
    if (friends.includes(student.id)) {
      setFriends((prev) => prev.filter((id) => id !== student.id));
    } else {
      setFriends((prev) => [...prev, student.id]);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('classmate_is_logged_in');
  };

  // Directory filter on name, ID, and Major
  const filteredStudents = students.filter((student) => {
    // Hide oneself from directory
    if (student.id === savedProfile.id) return false;

    // Filter by friends list if tab is active
    if (directoryTab === 'friends' && !friends.includes(student.id)) return false;

    const q = searchQuery.toLowerCase();
    return (
      student.name.toLowerCase().includes(q) ||
      student.studentId.includes(q) ||
      student.major.toLowerCase().includes(q) ||
      student.skills.some((s) => s.toLowerCase().includes(q))
    );
  });

  // Sorted list: Online friends first
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (a.status === 'online' && b.status !== 'online') return -1;
    if (a.status !== 'online' && b.status === 'online') return 1;
    return 0;
  });

  // Slice display depending on whether "ดูสมาชิกทั้งหมด" is clicked
  const displayedStudents = showAllClassmates ? sortedStudents : sortedStudents.slice(0, 3);

  // Statistics calculations
  const totalSentMessagesCount = messages.filter((m) => m.senderId === 'me' || m.senderId === savedProfile.id).length;
  const classmatesOnlineCount = students.filter((s) => s.status === 'online' && s.id !== savedProfile.id).length;

  if (!isLoggedIn) {
    return (
      <Login
        students={students}
        onLogin={(std) => {
          setSavedProfile(std);
          setIsLoggedIn(true);
          localStorage.setItem('classmate_is_logged_in', 'true');
          localStorage.setItem('classmate_profile', JSON.stringify(std));
        }}
        onRegister={(newStd) => {
          setStudents((prev) => [...prev, newStd]);
          setSavedProfile(newStd);
          setIsLoggedIn(true);
          localStorage.setItem('classmate_is_logged_in', 'true');
          localStorage.setItem('classmate_profile', JSON.stringify(newStd));
        }}
      />
    );
  }

  return (
    <div className="min-h-screen relative bg-[#0b1326] text-[#dae2fd] selection:bg-primary-custom/40 pb-20 md:pb-6">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="orb w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-indigo-500/10 top-[-50px] left-[-50px] animate-pulse" />
        <div className="orb w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] bg-primary-container/10 top-[40%] right-[-100px]" />
        <div className="orb w-[420px] sm:w-[600px] h-[420px] sm:h-[600px] bg-pink-500/5 bottom-[-100px] left-[25%]" />
      </div>

      {/* Top Navbar */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        savedProfile={savedProfile}
        onProfileClick={() => setActiveTab('profile')}
        onLogout={handleLogout}
        activeNotificationsCount={notificationsCount}
        onClearNotifications={() => setNotificationsCount(0)}
      />

      {/* Main Container */}
      <main className="relative z-10 pt-20 px-4 md:px-8 max-w-7xl mx-auto h-full">
        {/* Desk desktop and general layout: 12 Cols */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)] min-h-[580px] mt-2">
          
          {/* LEFT COLUMN: classmate directory sidebar (shown always on desktop, shown on directories/profile tab on mobile) */}
          <section
            className={`lg:col-span-4 lg:flex flex-col space-y-5 h-full ${
              activeTab === 'directory' || activeTab === 'profile' ? 'flex' : 'hidden'
            }`}
          >
            {activeTab === 'profile' ? (
              // Profile Editor panel
              <MyProfileEdit
                onProfileUpdate={handleProfileUpdate}
                savedProfile={savedProfile}
                metrics={{
                  totalSent: totalSentMessagesCount,
                  classmatesCount: students.length,
                  activeGroups: defaultGroups.length
                }}
              />
            ) : (
              // Student Directory list
              <div className="flex flex-col space-y-4 h-full">
                {/* Heading titles */}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-sans text-xl font-bold text-white flex items-center gap-2">
                      <Users size={20} className="text-primary-custom" />
                      สมาชิกในห้อง
                    </h2>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      ออนไลน์ {classmatesOnlineCount} จากทั้งหมด {filteredStudents.length} คน
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-primary-custom/10 text-primary-custom rounded-full font-sans text-xs font-semibold">
                    {students.length} คนในคลาส
                  </span>
                </div>

                {/* Directory Tabs */}
                <div className="flex bg-slate-900/60 p-1 rounded-xl border border-white/5 font-sans text-xs">
                  <button
                    onClick={() => setDirectoryTab('all')}
                    className={`flex-1 py-2 text-center rounded-lg font-semibold transition-all cursor-pointer ${
                      directoryTab === 'all'
                        ? 'bg-primary-custom text-on-primary-custom shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    ทั้งหมด ({students.filter(s => s.id !== savedProfile.id).length})
                  </button>
                  <button
                    onClick={() => setDirectoryTab('friends')}
                    className={`flex-1 py-2 text-center rounded-lg font-semibold transition-all cursor-pointer ${
                      directoryTab === 'friends'
                        ? 'bg-primary-custom text-on-primary-custom shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    เพื่อนของฉัน ({friends.length})
                  </button>
                </div>

                {/* Sound triggers & toggles */}
                <div className="flex items-center justify-between p-3 glass-surface rounded-xl border border-white/5 bg-slate-900/20 text-slate-300">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSoundEnabled(!soundEnabled)}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 transition-colors cursor-pointer"
                      title={soundEnabled ? 'ปิดมิวท์เสียง' : 'เปิดเสียงคุย'}
                    >
                      {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                    </button>
                    <span className="text-xs font-medium">เสียงแจ้งเตือนข้อความ</span>
                  </div>
                  <button
                    onClick={() => {
                      setMessages(defaultMessages);
                      alert('ย้อนสถานะข้อมูลแชทเริ่มต้นและคืนค่าตัวอย่างเสร็จสิ้น 🧹');
                    }}
                    className="text-[10px] text-primary-custom hover:underline font-semibold cursor-pointer"
                  >
                    ล้างประวัติแชท
                  </button>
                </div>

                {/* Search query report */}
                {searchQuery && (
                  <div className="text-xs text-slate-400 italic">
                    ผลการค้นหาสำหรับ "{searchQuery}" ({filteredStudents.length} คน):
                  </div>
                )}

                {/* Classmates Cards */}
                <div className="space-y-3.5 overflow-y-auto flex-1 pr-1 custom-scrollbar">
                  {sortedStudents.length === 0 ? (
                    <div className="text-center py-10 text-slate-400 text-xs">
                      ไม่พบเพื่อนร่วมชั้นที่ตรงกับที่ค้นหา
                    </div>
                  ) : (
                    displayedStudents.map((student) => (
                      <StudentCard
                        key={student.id}
                        student={student}
                        onViewProfile={(stud) => setSelectedStudentForModal(stud)}
                        onStartChat={(stud) => handleStartChatWithPartner(stud)}
                        isChattingWithThisStudent={activeChatPartner?.id === student.id}
                        isFriend={friends.includes(student.id)}
                        onToggleFriend={handleToggleFriend}
                      />
                    ))
                  )}

                  {/* Expand view classmates */}
                  {sortedStudents.length > 3 && (
                    <div className="pt-2 text-center">
                      <button
                        onClick={() => setShowAllClassmates(!showAllClassmates)}
                        className="text-primary-custom font-sans text-sm font-semibold hover:underline cursor-pointer"
                        id="btn-toggle-show-all"
                      >
                        {showAllClassmates ? 'พับแสดงสมาชิกดั้งเดิม ▲' : 'ดูสมาชิกทั้งหมด ▼'}
                      </button>
                    </div>
                  )}
                </div>

                {/* Sub banner widget */}
                <div className="p-4 rounded-xl glass-surface border border-indigo-900/40 bg-gradient-to-br from-indigo-950/20 to-slate-900/40 relative overflow-hidden">
                  <Sparkles size={16} className="text-primary-custom absolute top-3 right-3 animate-pulse" />
                  <h4 className="text-xs font-bold text-slate-200">ห้องรวมกลุ่มศึกษา</h4>
                  <p className="text-[11px] text-slate-400 mt-1">
                    กลุ่มอภิปรายเสมือนช่วยส่งเสริมความรู้ในสาขา โดยคุณสามารถสลับหรือเข้าร่วมหัวข้อวิชาเรียนเพื่อเริ่มทำความเข้าใจการบ้านไปพร้อมกันได้!
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* MAIN CHAT CONSOLE / GROUPS PANEL (takes 8 Cols on desktop, shown on messages/groups tab on mobile) */}
          <section
            className={`lg:col-span-8 flex flex-col h-full ${
              activeTab === 'messages' || activeTab === 'groups' ? 'flex' : 'hidden'
            }`}
          >
            {activeTab === 'groups' ? (
              // Study Groups list
              <div className="glass-surface rounded-2xl p-6 h-full overflow-y-auto custom-scrollbar bg-slate-900/20">
                <GroupList
                  groups={defaultGroups}
                  selectedGroupId={selectedGroupId}
                  onSelectGroup={(id) => {
                    const grp = defaultGroups.find((g) => g.id === id);
                    if (grp) {
                      handleStartGroupChat(grp.id);
                    }
                  }}
                />
              </div>
            ) : (
              // Chat conversation engine
              <div className="flex-1 h-full">
                {/* Back button on mobile to return into directory */}
                <div className="lg:hidden flex items-center justify-between p-2 mb-2">
                  <button
                    onClick={() => setActiveTab('directory')}
                    className="flex items-center gap-1.5 text-xs text-indigo-300 hover:text-white"
                  >
                    <ArrowLeft size={16} />
                    กลับไปหน้ารายชื่อเพื่อนร่วมชั้น
                  </button>

                  {activeChatPartner && (
                    <button
                      onClick={() => {
                        setActiveChatPartner(undefined);
                        setSelectedGroupId('group');
                      }}
                      className="text-xs text-slate-400 border border-white/5 px-2 py-0.5 rounded"
                    >
                      สลับไปห้องคุยกลุ่มรวม
                    </button>
                  )}
                </div>

                {/* Chat workspace container */}
                <ChatPanel
                  chatTitle={activeChatPartner ? `คุยเดี่ยว: ${activeChatPartner.name}` : 'ห้องสนทนา'}
                  chatId={activeChatPartner ? activeChatPartner.id : selectedGroupId}
                  messages={messages.filter((msg) =>
                    activeChatPartner
                      ? msg.chatId === activeChatPartner.id
                      : msg.chatId === selectedGroupId
                  )}
                  onSendMessage={handleSendMessage}
                  typingStatus={typingStatus}
                  activeChatPartner={activeChatPartner}
                  activeVoiceCall={activeVoiceCall}
                />
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Floating student detail modal */}
      <StudentProfileModal
        student={selectedStudentForModal}
        onClose={() => setSelectedStudentForModal(null)}
        onStartChat={(stud) => handleStartChatWithPartner(stud)}
        isFriend={selectedStudentForModal ? friends.includes(selectedStudentForModal.id) : false}
        onToggleFriend={handleToggleFriend}
      />

      {/* Interactive Mobile Bottom bar indicator navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2.5 bg-slate-950/85 backdrop-blur-[20px] rounded-t-xl border-t border-white/10 shadow-lg">
        <button
          onClick={() => setActiveTab('directory')}
          className={`flex flex-col items-center justify-center rounded-xl py-1 px-3.5 transition-all text-xs font-sans ${
            activeTab === 'directory'
              ? 'bg-primary-container text-white py-1.5'
              : 'text-slate-400 hover:bg-white/5'
          }`}
          id="tab-directory"
        >
          <Users size={18} />
          <span className="text-[10px] mt-0.5 font-medium">ทำเนียบเพื่อน</span>
        </button>

        <button
          onClick={() => setActiveTab('messages')}
          className={`flex flex-col items-center justify-center rounded-xl py-1 px-3.5 transition-all text-xs font-sans relative ${
            activeTab === 'messages'
              ? 'bg-primary-container text-white py-1.5'
              : 'text-slate-400 hover:bg-white/5'
          }`}
          id="tab-messages"
        >
          <MessageSquare size={18} />
          <span className="text-[10px] mt-0.5 font-medium">ห้องสนทนา</span>
          {notificationsCount > 0 && (
            <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-primary-custom" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('groups')}
          className={`flex flex-col items-center justify-center rounded-xl py-1 px-3.5 transition-all text-xs font-sans ${
            activeTab === 'groups'
              ? 'bg-primary-container text-white py-1.5'
              : 'text-slate-400 hover:bg-white/5'
          }`}
          id="tab-groups"
        >
          <Layers size={18} />
          <span className="text-[10px] mt-0.5 font-medium">กลุ่มติวสอบ</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center justify-center rounded-xl py-1 px-3.5 transition-all text-xs font-sans ${
            activeTab === 'profile'
              ? 'bg-primary-container text-white py-1.5'
              : 'text-slate-400 hover:bg-white/5'
          }`}
          id="tab-profile"
        >
          <User size={18} />
          <span className="text-[10px] mt-0.5 font-medium">โปรไฟล์ฉัน</span>
        </button>
      </nav>
    </div>
  );
}

