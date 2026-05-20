'use client';

import { useState, useEffect, useRef } from 'react';
import { Headset, CheckCircle2, Paperclip, Send, Loader2, MessageCircle } from 'lucide-react';
import { useAuth, API_URL } from '@/app/context/AuthContext';
import { io, Socket } from 'socket.io-client';
import axios from 'axios';

interface Message {
  _id?: string;
  sender: string;
  receiver?: string;
  content: string;
  createdAt: string;
  read?: boolean;
}

interface Contact {
  _id: string;
  fullName: string;
  role: string;
}

const SOCKET_URL = 'http://localhost:5001';

export default function MessagesPage() {
  const { user } = useAuth();
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<Socket | null>(null);

  // Connect socket and listen for new messages
  useEffect(() => {
    if (!user?.token) return;
    const socket = io(SOCKET_URL);
    socketRef.current = socket;

    socket.on(`new_message_${user._id}`, (msg: Message) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => { socket.disconnect(); };
  }, [user]);

  // Fetch contacts
  useEffect(() => {
    if (!user?.token) return;
    axios.get(`${API_URL}/messages/contacts`, {
      headers: { Authorization: `Bearer ${user.token}` },
    }).then(res => setContacts(res.data)).catch(() => {});
  }, [user]);

  // Load conversation on contact select
  useEffect(() => {
    if (!selectedContact || !user?.token) return;
    setLoadingMessages(true);
    axios.get(`${API_URL}/messages/${selectedContact._id}`, {
      headers: { Authorization: `Bearer ${user.token}` },
    }).then(res => {
      setMessages(res.data);
    }).catch(() => {}).finally(() => setLoadingMessages(false));
  }, [selectedContact, user]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || !selectedContact || !user?.token) return;
    setSending(true);
    const tempMsg: Message = {
      sender: user._id,
      receiver: selectedContact._id,
      content: inputValue,
      createdAt: new Date().toISOString(),
    };
    setMessages(prev => [...prev, tempMsg]);
    setInputValue('');
    try {
      await axios.post(`${API_URL}/messages`, {
        receiverId: selectedContact._id,
        content: tempMsg.content,
      }, { headers: { Authorization: `Bearer ${user.token}` } });
    } catch (e) {
      setMessages(prev => prev.slice(0, -1)); // rollback
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const formatTime = (dateStr: string) =>
    new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toLowerCase();

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="flex h-[calc(100vh-140px)] gap-0 border border-gray-200 rounded-xl overflow-hidden bg-white">

      {/* Contacts Sidebar */}
      <div className="w-[260px] shrink-0 border-r border-gray-200 flex flex-col">
        <div className="p-5 border-b border-gray-200">
          <h2 className="text-[18px] font-extrabold text-black">Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {contacts.length === 0 ? (
            <div className="p-6 text-center">
              <MessageCircle size={32} className="mx-auto text-gray-300 mb-2" />
              <p className="text-[12px] font-medium text-gray-500">No conversations yet</p>
            </div>
          ) : (
            contacts.map(contact => (
              <button
                key={contact._id}
                onClick={() => setSelectedContact(contact)}
                className={`w-full flex items-center gap-3 px-4 py-3 border-b border-gray-100 hover:bg-orange-50 transition-colors text-left ${selectedContact?._id === contact._id ? 'bg-orange-50 border-l-4 border-l-[#f05a1e]' : ''}`}
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f05a1e] to-orange-300 flex items-center justify-center text-white font-bold text-[14px] shrink-0">
                  {contact.fullName[0].toUpperCase()}
                </div>
                <div>
                  <div className="text-[13px] font-extrabold text-black">{contact.fullName}</div>
                  <div className="text-[11px] font-medium text-gray-500 capitalize">{contact.role}</div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {!selectedContact ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <MessageCircle size={56} className="text-gray-200 mb-4" />
            <h3 className="text-[18px] font-extrabold text-black mb-2">Select a conversation</h3>
            <p className="text-[13px] font-medium text-gray-500">Choose a contact from the left to start chatting</p>
          </div>
        ) : (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f05a1e] to-orange-300 flex items-center justify-center text-white font-bold text-[14px]">
                {selectedContact.fullName[0].toUpperCase()}
              </div>
              <div>
                <div className="text-[14px] font-extrabold text-black">{selectedContact.fullName}</div>
                <div className="text-[11px] font-medium text-green-500">Online</div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {loadingMessages ? (
                <div className="flex justify-center py-10"><Loader2 size={28} className="animate-spin text-[#f05a1e]" /></div>
              ) : messages.length === 0 ? (
                <div className="text-center text-[13px] font-medium text-gray-400 py-10">
                  No messages yet. Say hello! 👋
                </div>
              ) : (
                <>
                  <div className="text-center font-extrabold text-[13px] text-gray-500 mb-2">
                    {formatDate(messages[0].createdAt)}
                  </div>
                  {messages.map((msg, i) => {
                    const isMe = msg.sender === user?._id;
                    return (
                      <div key={i} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} w-full`}>
                        <div className={`flex items-center gap-2 mb-1 ${isMe ? 'flex-row-reverse' : ''}`}>
                          {isMe ? (
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#f05a1e] to-orange-300 flex items-center justify-center text-white font-bold text-[10px]">
                              {user.fullName[0]}
                            </div>
                          ) : (
                            <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-[10px]">
                              {selectedContact.fullName[0]}
                            </div>
                          )}
                          <span className="text-[12px] font-extrabold text-black">{isMe ? 'Me' : selectedContact.fullName}</span>
                        </div>
                        <div className={`p-4 max-w-[65%] relative rounded-2xl ${isMe
                          ? 'bg-[#FFF5F0] border border-[#FFE8D6] rounded-tr-none'
                          : 'bg-[#F8F9FA] border border-gray-200 rounded-tl-none'
                        }`}>
                          <p className="text-[14px] font-medium text-black leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                          <div className={`text-[10px] font-bold mt-1 ${isMe ? 'text-right text-orange-400' : 'text-gray-400'}`}>
                            {formatTime(msg.createdAt)} {isMe && '✓✓'}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your message..."
                    className="w-full pl-4 pr-12 py-3.5 border border-gray-300 rounded-xl focus:outline-none focus:border-[#f05a1e] text-[14px] font-medium"
                  />
                  <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <Paperclip size={18} />
                  </button>
                </div>
                <button
                  onClick={handleSend}
                  disabled={sending || !inputValue.trim()}
                  className="bg-[#f05a1e] hover:bg-[#d84e18] text-white w-12 h-12 rounded-xl flex items-center justify-center transition-colors shadow-md shrink-0 disabled:opacity-50"
                >
                  {sending ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} className="ml-0.5" />}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
