export interface Student {
  id: string; // unique database / state key
  studentId: string; // academic ID like "12345"
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'busy';
  bio: string;
  major: string;
  email: string;
  interests: string[];
  skills: string[];
  password?: string;
}


export interface Message {
  id: string;
  chatId: string; // "group" or individual student.id
  senderId: string; // student.id or "me" (วีระชัย)
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string; // e.g. "10:45 AM"
}

export interface StudyGroup {
  id: string;
  name: string;
  description: string;
  subjectCode: string;
  memberCount: number;
  tags: string[];
}
