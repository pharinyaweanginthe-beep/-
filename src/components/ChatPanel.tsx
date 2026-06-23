import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Video,
  MoreVertical,
  PlusCircle,
  Smile,
  Send,
  Sparkles,
  Link,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  Compass,
  AlertCircle
} from 'lucide-react';
import { Message, Student } from '../types';

interface ChatPanelProps {
  chatTitle: string;
  chatId: string; // "group" or individual student.id
  messages: Message[];
  onSendMessage: (text: string) => void;
  typingStatus: string;
  activeChatPartner?: Student;
  activeVoiceCall: () => void;
}

const COMMON_EMOJIS = ['😊', '😂', '👍', '🙌', '🎓', '📚', '🔥', '💻', '💡', '✨', '🥺', '🎉'];

export default function ChatPanel({
  chatTitle,
  chatId,
  messages,
  onSendMessage,
  typingStatus,
  activeChatPartner,
  activeVoiceCall
}: ChatPanelProps) {
  const [text, setText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const [activeCallSim, setActiveCallSim] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!text.trim()) return;
    onSendMessage(text);
    setText('');
    setShowEmojiPicker(false);
    setShowAttachmentMenu(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const insertEmoji = (emoji: string) => {
    setText((prev) => prev + emoji);
  };

  const handleMockAttachment = (type: string) => {
    alert(`⚡ [แชทจำลอง]: แนบข้อมูล "${type}" เรียบร้อย! ระบบส่งลิงก์การเรียนรู้เข้าร่วมแล้วในกระดานคุย`);
    setShowAttachmentMenu(false);
    onSendMessage(`[แนบไฟล์]: 📂 ลิงก์ดาวน์โหลดเอกสารสำหรับเนื้อหาการเรียนล่าสุด (${type})`);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden relative">
      {/* Voice Call Overlay simulator */}
      {activeCallSim && (
        <div className="absolute inset-x-4 top-20 z-30 glass-surface p-4 rounded-xl border border-primary-custom/40 flex items-center justify-between text-slate-200 bg-slate-900/95 shadow-xl">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <div>
              <p className="text-xs font-bold text-white">กำลังอยู่ในการโทรคุยกลุ่มเสมือน (Online Study Call)</p>
              <p className="text-[10px] text-slate-400">ผู้เข้าร่วม: 4 คน | สมชาย, วีระชัย, พิจิตรา, ณัฐพงษ์</p>
            </div>
          </div>
          <button
            onClick={() => setActiveCallSim(false)}
            className="px-3 py-1 bg-red-650 hover:bg-red-750 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            วางสาย
          </button>
        </div>
      )}

      {/* Chat Header */}
      <div className="glass-surface rounded-t-2xl p-5 border-b-0 flex items-center justify-between relative bg-slate-900/40">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary-custom border border-primary-custom/10">
            {activeChatPartner ? (
              <img
                src={activeChatPartner.avatar}
                alt={activeChatPartner.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <Compass size={20} className="text-primary-custom animate-pulse" />
            )}
          </div>
          <div>
            <h2 className="font-bold text-white leading-tight font-sans text-base flex items-center gap-2">
              {chatTitle}
              {activeChatPartner && (
                <span
                  className={`w-2 w-2 h-2 rounded-full ${
                    activeChatPartner.status === 'online'
                      ? 'bg-green-400'
                      : activeChatPartner.status === 'busy'
                      ? 'bg-red-400'
                      : 'bg-slate-400'
                  }`}
                />
              )}
            </h2>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
              {typingStatus ? (
                <>
                  <span className="inline-flex gap-0.5 items-center">
                    <span className="w-1.5 h-1.5 bg-primary-custom rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-primary-custom rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-primary-custom rounded-full animate-bounce" />
                  </span>
                  <span className="text-primary-custom/90 font-medium">{typingStatus}</span>
                </>
              ) : activeChatPartner ? (
                activeChatPartner.status === 'online' ? 'พร้อมติดต่อกลับ' : 'ผู้ใช้ออฟไลน์ชั่วคราว'
              ) : (
                'ห้องรวมคณะเทคโนโลยีสารสนเทศ IT-301'
              )}
            </p>
          </div>
        </div>

        {/* Header Action icons */}
        <div className="flex gap-1">
          <button
            onClick={() => {
              setActiveCallSim(true);
              activeVoiceCall();
            }}
            className="p-2 rounded-lg hover:bg-white/5 text-slate-300 hover:text-primary-custom transition-all active:scale-90"
            title="เริ่มวิดีโอคอล"
          >
            <Video size={18} />
          </button>
          <button
            onClick={() => alert('ตัวเลือกเพิ่มเติม: เปิดเสียงห้องสนทนา, ล้างแชทปัจจุบัน, ส่งรายงานไปยังอาจารย์')}
            className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-all"
          >
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      {/* Messages Scrolling Grid */}
      <div className="glass-surface flex-1 overflow-y-auto p-5 space-y-5 custom-scrollbar bg-slate-950/25">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-2 p-6 text-center">
            <MessageSquare size={36} className="text-slate-500 stroke-[1.5]" />
            <p className="text-sm font-medium">ยังไม่มีข้อความคุยกันในห้องนี้</p>
            <p className="text-xs text-slate-550 max-w-xs">พิมพ์ข้อความทักทายแรกของคุณด้านล่าง เพื่อเปิดการอภิปรายกับเพื่อนๆ คณะ!</p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.senderId === 'me';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: isMe ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, type: 'spring', damping: 20 }}
                className={`flex gap-3 max-w-[85%] sm:max-w-[75%] ${isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Sender Avatar */}
                <img
                  src={msg.senderAvatar}
                  alt={msg.senderName}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-white/5"
                />

                <div className="flex flex-col">
                  {/* Name banner */}
                  <span className={`text-xs text-slate-400 mb-1 font-sans ${isMe ? 'text-right' : 'text-left'}`}>
                    {msg.senderName}
                  </span>

                  {/* Bubble text */}
                  <div
                    className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm break-words select-text ${
                      isMe
                        ? 'bg-primary-container text-on-primary-container rounded-tr-none border border-violet-700/35'
                        : 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700/30'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Time flag */}
                  <span className={`text-[10px] text-slate-450 mt-1 ${isMe ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input panel block */}
      <div className="glass-surface rounded-b-2xl p-4 mt-1 border-t-0 bg-slate-900/40 relative">
        <form onSubmit={handleSubmit} className="relative z-10 flex items-center gap-2.5 bg-slate-950/40 rounded-xl px-3 py-1.5 border border-white/10 focus-within:border-primary-custom/60 focus-within:ring-1 focus-within:ring-primary-custom/40 transition-all">
          {/* plus trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowAttachmentMenu(!showAttachmentMenu)}
              className="text-slate-400 hover:text-primary-custom transition-colors p-1.5 focus:outline-none"
            >
              <PlusCircle size={20} />
            </button>

            {/* Quick attachment mock tool */}
            <AnimatePresence>
              {showAttachmentMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute bottom-11 left-0 w-48 rounded-xl glass-surface p-2 z-50 border border-white/10 shadow-xl bg-slate-900/98"
                >
                  <div className="text-[10px] text-slate-400 font-bold px-2 py-1 uppercase tracking-wider">แชร์ข้อมูลการศึกษา</div>
                  <button
                    type="button"
                    onClick={() => handleMockAttachment('สรุปบทเรียนฟิสิกส์.pdf')}
                    className="w-full text-left px-2 py-1.5 hover:bg-white/5 text-xs text-slate-200 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <FileText size={13} className="text-indigo-400" />
                    ส่งสรุปบทเรียน PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMockAttachment('โปรเจกต์_App.zip')}
                    className="w-full text-left px-2 py-1.5 hover:bg-white/5 text-xs text-slate-200 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <Link size={13} className="text-emerald-400" />
                    แนบลิงก์กูเกิลไดรฟ์
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMockAttachment('ตารางติวไฟนอล.png')}
                    className="w-full text-left px-2 py-1.5 hover:bg-white/5 text-xs text-slate-200 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <ImageIcon size={13} className="text-pink-400" />
                    แชร์รูปภาพบันทึกบอร์ด
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-sm py-1.5 text-white placeholder-slate-400"
            placeholder="พิมพ์ข้อความ..."
          />

          {/* Emoji button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="text-slate-400 hover:text-primary-custom transition-colors p-1.5 focus:outline-none"
            >
              <Smile size={20} />
            </button>

            {/* Emoji popover */}
            <AnimatePresence>
              {showEmojiPicker && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute bottom-11 right-0 w-44 rounded-xl glass-surface p-2 z-50 border border-white/10 shadow-xl bg-slate-900/98"
                >
                  <div className="grid grid-cols-4 gap-1">
                    {COMMON_EMOJIS.map((emoji) => (
                      <button
                        type="button"
                        key={emoji}
                        onClick={() => insertEmoji(emoji)}
                        className="p-1.5 text-base hover:bg-white/10 rounded-md transition-colors"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submit Action button */}
          <button
            type="submit"
            className="bg-primary-custom hover:opacity-90 active:scale-95 transition-all text-on-primary-custom h-9 px-4.5 rounded-lg flex items-center gap-1.5 font-bold font-sans text-xs cursor-pointer"
            id="btn-chat-send"
          >
            ส่งข้อความ
            <Send size={12} />
          </button>
        </form>
      </div>
    </div>
  );
}
