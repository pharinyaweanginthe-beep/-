import { Student, Message, StudyGroup } from './types';

export const currentUser = {
  id: 'me',
  studentId: '12399',
  name: 'วีระชัย ใจซื่อ',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARdpUPR4DNAmT06Ek_gl7N8bOWoru-bUpxnej3PTJns01YRH6oIRwbp_EvdSV441pWSElTuwTGDejmlCtelXxncWvvl-57bpUmhGNXXGHcNU5gU5Y9xTcweyV0JADFFCtYmaD6o9FBVIPI6YD1_h5C79FtXk3CLYx0NvAKnF4V8DPvV_pn2D_4IMSTGOjc5NccD7peU-eRnF7MoA3ytCWHR7kZ1u3fLKphAaZ2RtCJcUaRa2oTBCV8Lf9voRN0cP71ys6CAt2WbBaP',
  status: 'online' as const,
  bio: 'นักศึกษาชั้นปีที่ 3 คณะเทคโนโลยีสารสนเทศ ชอบเขียนโค้ดและทำโปรเจกต์ใหม่ๆ ยินดีที่ได้รู้จักทุกคนครับ!',
  major: 'Information Technology',
  email: 'weerachai.jai@university.ac.th',
  interests: ['Frontend', 'React', 'Video Games', 'Music'],
  skills: ['React', 'TypeScript', 'TailwindCSS', 'Node.js']
};

export const defaultStudents: Student[] = [
  {
    id: 'somchai',
    studentId: '12345',
    name: 'สมชาย ใจดี',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgLdfXkWO4urVUqTQZebpaRqTZbrS3MXhYCZtdQjBf404Lx3lKZHZHKaN9m8tStR2cLJmTyYdf0598Z3ZG62Ts1Q4VYpIbgJPrk8QEQjgX9EMHFM6_WHck2r8FZmBPTFGkYAnmH96TWnw3EcSVQ4cMQxRVyUYHxgloixD0EJGm8U2TaCClB04Qtm3mKt1XKbZ792MVhzi1WarwmDvdHuW9UautGZcR5yMVEwtqBnFZOB8UnKUWXtP2xgt11PXg9mDFVZG9hL0dOZKv',
    status: 'online',
    bio: 'สวัสดีครับผมสมชาย ยินดีช่วยเหลือเพื่อนๆ ในวิชาการเขียนโปรแกรมและการออกแบบฐานข้อมูลเสมอนะครับ ทักแชทมาปรึกษาได้ครับ',
    major: 'Computer Science',
    email: 'somchai.jai@student.univer.ac.th',
    interests: ['AI & ML', 'Databases', 'Coffee Brewing', 'Cat Videos'],
    skills: ['Python', 'SQL', 'Data Analytics', 'C++']
  },
  {
    id: 'somying',
    studentId: '12346',
    name: 'สมหญิง รักเรียน',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkkpRyHZ5Kn92i9FmATU67CNlD598u96TZuaRmK3laQsd1MYuxG3jwrlxQr6mG0uXKlKWZxcysSx8Vams2flEYuPbofWNGtCYXTBFkTLD94E9VU5dg1tfrj6hjMrFF41Hz0-wg9r7YFL3fXadZg9Ti9IVZ207dtnCI2fiWpPSN__05mqqq-WlHmKULK8NG5KxhWarRL8dZqY6YpJIPl2oHJTgNMkDL9ARh5Y791eE-MdGCYCQmWeGunK7lp-v-ox5xJYmbNIzLAIzB',
    status: 'offline',
    bio: 'คนรักการอ่านและการทำงานกลุ่ม มุ่งมั่นที่จะเข้าใจทุกบทเรียน ชอบจดสรุปเนื้อหาการเรียนแจกเพื่อนๆ ค่ะ',
    major: 'Software Engineering',
    email: 'somying.rak@student.univer.ac.th',
    interests: ['Study Summaries', 'Software Architecture', 'Novel Reading'],
    skills: ['System Design', 'Doc Editing', 'Figma', 'Java']
  },
  {
    id: 'nattapong',
    studentId: '12347',
    name: 'ณัฐพงษ์ มั่นคง',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzZgCf-cFZosH3ILxPHspAjA7p-NJ5m5TVgCgzFOuCrrWzdsWBQrEbuKJL87PCja5_lsJMWjYiSowa_ZQjTMO_73kRCZ8WOt8XAfv0-Y-cSCKC4O0zjsktrwbdzkzyF3bQiczZeaUotxiOFtLvhlsamMhIX96kpArYHgumEKy0FyAlPqpG4X9BVVIjHslyePWFW52d5Nld12Djx_2Ceg2gKP24HMRtit__4-0AQt4fClRoFV10RjUSUaT-qXbJmJGYTLL25AfG80b0',
    status: 'online',
    bio: 'สายลุยทำกิจกรรม อดีตประธานสโมสรนักศึกษา ชื่นชอบการเขียนบอร์ดสมองกลและ IoT ว่างๆ เล่นบาสเกตบอลกันได้ครับ',
    major: 'Computer Engineering',
    email: 'nattapong.man@student.univer.ac.th',
    interests: ['IoT', 'Microcontrollers', 'Basketball', 'Hiking'],
    skills: ['Embedded C', 'Hardware Design', 'Arduino', 'Raspberry Pi']
  },
  {
    id: 'pichitra',
    studentId: '12348',
    name: 'พิจิตรา ตั้งใจ',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-ns7R8uCfhdbzfO-qc4RbSpi4RbVcag-NjklFCPLwwpU_b0lFaIbQbQdJu6oYV4L3pLWhV-RE41vnCFhO0TY8MsBJhdv0nEyqff4AiZGZ1rH-jEB7Uxx6XwAjACx3qyZTYyAVzE30Pem3-Tbzsw-4n_74c-7uPgyxLl-w7cGeYc0wPYyUdd8os_xyloOVkMhDPx7K4G7P6C1HNJqnMoLirI46AjsuZluVrAIY8cf9_-Yq5ZbmVH2C3_2Pdr78boVYihRHuEGgG2G7',
    status: 'busy',
    bio: 'ชอบการออกแบบ UX/UI ที่สวยงามและตอบโจทย์ผู้ใช้งาน ยินดีต้อนรับเพื่อนๆ ทุกคนที่อยากแลกเปลี่ยนความคิดเห็นด้านดีไซน์',
    major: 'Digital Media Design',
    email: 'pichitra.tang@student.univer.ac.th',
    interests: ['Color Schemes', 'Typography', 'Photography', 'Mockup Design'],
    skills: ['Figma', 'Adobe Illustrator', 'Photoshop', 'UX Research']
  },
  {
    id: 'anupong',
    studentId: '12349',
    name: 'อนุมัติ มั่งคั่ง',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlEORRG-pMoeo4bblV23wFeyC2_HnXzBPljJkZdSR3mYqnVWM5hh_qHBG16d5BR0csmKQlU5d4PZ4UGity8T_U_U3_muGnQnyOc0Bdg6DG0G0fAjKCX-mmbdii2_RaqZ2OCU9as316AeuNm1XU6YNFpcMdVkvCHKMdR_jiKIlk89mx8eiTFRsQw8aErg2XU-A8vHV_E-eoxLfRYvmIZ7WnAcrROd9x82v-n16VBN9VGl8RfoKjgvuZQI9UrxOUg9jGBT3Z9nKO1Gz3',
    status: 'online',
    bio: 'ผู้คลั่งไคล้ในบล็อกเชนและความปลอดภัยระบบไซเบอร์ ยินดีให้ปรึกษาเรื่องรหัสผ่านและความปลอดภัยนะคร้าบ',
    major: 'Cyber Security',
    email: 'anumat.man@student.univer.ac.th',
    interests: ['Cryptography', 'Linux', 'Ethical Hacking', 'Stargazing'],
    skills: ['Bash Scripting', 'Kali Linux', 'Rust', 'Docker']
  }
];

export const defaultGroups: StudyGroup[] = [
  {
    id: 'group_it',
    name: 'กลุ่มติวสอบ IT-301',
    description: 'แลกเปลี่ยนความรู้เรื่อง Web Development เตรีอมพร้อมสอบกลางภาคสัปดาห์หน้า',
    subjectCode: 'IT-301 Web Tech',
    memberCount: 18,
    tags: ['Web Dev', 'React', 'Exam Prep']
  },
  {
    id: 'group_figma',
    name: 'แก๊งดราฟต์งาน UI/UX Design',
    description: 'รวบรวมคนสนใจงานออกแบบ UI และจัดประกวดสัปดาห์ละครั้งเพื่อพัฒนาสกิลไปด้วยกัน',
    subjectCode: 'DMD-204 UX Design',
    memberCount: 12,
    tags: ['UX/UI', 'Figma', 'Feedback']
  },
  {
    id: 'group_hardware',
    name: 'สมาคมคนรักไมโครคอนโทรลเลอร์',
    description: 'แชร์โปรเจกต์ IoT ดีๆ และโค้ดสั่งการเซ็นเซอร์ควบคุมระดับน้ำและความชื้นอัจฉริยะ',
    subjectCode: 'CPE-303 Embedded Systems',
    memberCount: 15,
    tags: ['IoT', 'Arduino', 'Hardware']
  }
];

export const defaultMessages: Message[] = [
  {
    id: 'm1',
    chatId: 'group',
    senderId: 'somchai',
    senderName: 'สมชาย ใจดี',
    senderAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgLdfXkWO4urVUqTQZebpaRqTZbrS3MXhYCZtdQjBf404Lx3lKZHZHKaN9m8tStR2cLJmTyYdf0598Z3ZG62Ts1Q4VYpIbgJPrk8QEQjgX9EMHFM6_WHck2r8FZmBPTFGkYAnmH96TWnw3EcSVQ4cMQxRVyUYHxgloixD0EJGm8U2TaCClB04Qtm3mKt1XKbZ792MVhzi1WarwmDvdHuW9UautGZcR5yMVEwtqBnFZOB8UnKUWXtP2xgt11PXg9mDFVZG9hL0dOZKv',
    text: 'สวัสดีครับ',
    timestamp: '10:45 AM'
  },
  {
    id: 'm2',
    chatId: 'group',
    senderId: 'somying',
    senderName: 'สมหญิง รักเรียน',
    senderAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkkpRyHZ5Kn92i9FmATU67CNlD598u96TZuaRmK3laQsd1MYuxG3jwrlxQr6mG0uXKlKWZxcysSx8Vams2flEYuPbofWNGtCYXTBFkTLD94E9VU5dg1tfrj6hjMrFF41Hz0-wg9r7YFL3fXadZg9Ti9IVZ207dtnCI2fiWpPSN__05mqqq-WlHmKULK8NG5KxhWarRL8dZqY6YpJIPl2oHJTgNMkDL9ARh5Y791eE-MdGCYCQmWeGunK7lp-v-ox5xJYmbNIzLAIzB',
    text: 'สวัสดีจ้า',
    timestamp: '10:46 AM'
  },
  {
    id: 'm3',
    chatId: 'group',
    senderId: 'me',
    senderName: 'วีระชัย ใจซื่อ',
    senderAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARdpUPR4DNAmT06Ek_gl7N8bOWoru-bUpxnej3PTJns01YRH6oIRwbp_EvdSV441pWSElTuwTGDejmlCtelXxncWvvl-57bpUmhGNXXGHcNU5gU5Y9xTcweyV0JADFFCtYmaD6o9FBVIPI6YD1_h5C79FtXk3CLYx0NvAKnF4V8DPvV_pn2D_4IMSTGOjc5NccD7peU-eRnF7MoA3ytCWHR7kZ1u3fLKphAaZ2RtCJcUaRa2oTBCV8Lf9voRN0cP71ys6CAt2WbBaP',
    text: 'ส่งงานแล้วนะ',
    timestamp: '11:02 AM'
  }
];

export const replySimulationPool: Record<string, string[]> = {
  default: [
    'โอเคเลยครับ เดี๋ยวผมลองทำตามดูนะ!',
    'ขอบคุณสำหรับคำแนะนำมากๆ เลยครับ ช่วยได้เยอะเลย!',
    'สู้ๆ นะพวกเรา สัปดาห์หน้าเจอกันที่ห้องสมุดกลางนะ',
    'สุดยอดเลยเพื่อน แปะลิงก์ของโปรเจกต์ไว้ให้ด้วยน้า',
    'เยิ่ยมมากเลย! คืนนี้มีติวอีกไหมอะ?',
    'ใครทำข้อ 3 ในใบงานเสร็จแล้วบ้าง ขอดูดริฟต์เป็นแนวทางหน่อยจิ',
    'ฮ่าๆ เข้าใจแจ่มแจ้งเลยฮะ'
  ],
  somchai: [
    'สวัสดีครับ มีเรื่องอะไรให้สมชายช่วยเหลือแอดไลน์มาถามได้เลยน้า',
    'เรื่องเขียนฐานข้อมูลนี่เข้าใจง่ายขึ้นเยอะเลยถ้าใช้ visualizer',
    'ผมกำลังเขียนโปรแกรมตัวใหม่อยู่ สนใจมาร่วมทีมไหมครับ?'
  ],
  somying: [
    'แชร์ไฟล์สรุปเนื้อหาให้ในกลุ่มส่งการบ้านแล้วนะคะ เข้าไปโหลดได้เลยจ้า',
    'อย่าลืมทบทวนเรื่อง Interface และ Polymorphism ก่อนสอบกลางภาคนะคะทุกคน',
    'การบ้านวิชานี้ส่งก่อนเที่ยงคืนวันนี้นะคะ อย่าลืมส่งกันน้า'
  ]
};
export const getSimulationReply = (speakerId: string): string => {
  const pool = replySimulationPool[speakerId] || replySimulationPool.default;
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
};
