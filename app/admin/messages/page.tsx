'use client';

import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Search, Send, Link as LinkIcon, Loader2, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAdminAuth, ADMIN_API_URL } from '@/app/admin/context/AdminAuthContext';
import { io, Socket } from 'socket.io-client';

interface Conversation {
  _id: string;
  user: { _id: string; fullName: string; email?: string; avatar?: string };
  lastMessage: string;
  unreadCount: number;
  updatedAt: string;
}

interface Message {
  _id: string;
  sender: 'admin' | 'user';
  content: string;
  createdAt: string;
  read: boolean;
}

const PAGE_SIZE = 10;

export default function MessagesPage() {
  const { admin } = useAdminAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConv, setSelectedConv] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [search, setSearch] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [convPage, setConvPage] = useState(1);
  const [convTotal, setConvTotal] = useState(0);
  const [loadingConvs, setLoadingConvs] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<Socket | null>(null);

  // Fetch conversations
  const fetchConversations = async () => {
    if (!admin?.token) return;
    setLoadingConvs(true);
    try {
      const res = await axios.get(`${ADMIN_API_URL}/admin/messages/conversations`, {
        headers: { Authorization: `Bearer ${admin.token}` },
        params: { page: convPage, limit: PAGE_SIZE, search: search || undefined },
      });
      setConversations(res.data.conversations ?? res.data);
      setConvTotal(res.data.total ?? res.data.length);
    } catch {
      setError('Failed to load conversations.');
    } finally {
      setLoadingConvs(false);
    }
  };

  useEffect(() => { fetchConversations(); }, [admin, convPage]);

  // Fetch messages for selected conversation
  useEffect(() => {
    if (!selectedConv || !admin?.token) return;
    setLoadingMessages(true);
    axios.get(`${ADMIN_API_URL}/admin/messages/conversations/${selectedConv._id}`, {
      headers: { Authorization: `Bearer ${admin.token}` },
    }).then(res => setMessages(res.data.messages ?? res.data))
      .catch(() => setError('Failed to load messages.'))
      .finally(() => setLoadingMessages(false));
  }, [selectedConv, admin]);

  // Socket.io for real-time messaging
  useEffect(() => {
    if (!admin?.token) return;
    const socket = io('http://localhost:5001', { auth: { token: admin.token } });
    socketRef.current = socket;

    socket.on('admin_message', (msg: Message) => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on('new_conversation', () => {
      fetchConversations();
    });

    return () => { socket.disconnect(); };
  }, [admin]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim() || !selectedConv || !admin?.token) return;
    setSending(true);
    const content = newMessage.trim();
    setNewMessage('');
    try {
      const res = await axios.post(
        `${ADMIN_API_URL}/admin/messages/conversations/${selectedConv._id}/send`,
        { content },
        { headers: { Authorization: `Bearer ${admin.token}` } }
      );
      setMessages(prev => [...prev, res.data]);
      // Emit via socket
      socketRef.current?.emit('admin_send_message', { conversationId: selectedConv._id, content });
    } catch {
      setError('Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  const totalConvPages = Math.max(1, Math.ceil(convTotal / PAGE_SIZE));

  const groupMessagesByDate = (msgs: Message[]) => {
    const groups: { date: string; messages: Message[] }[] = [];
    msgs.forEach(msg => {
      const date = new Date(msg.createdAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'long', year: 'numeric' });
      const last = groups[groups.length - 1];
      if (last && last.date === date) {
        last.messages.push(msg);
      } else {
        groups.push({ date, messages: [msg] });
      }
    });
    return groups;
  };

  return (
    <div className="p-8">
      <h1 className="text-[32px] font-extrabold text-black tracking-tight mb-8">Message</h1>

      {error && (
        <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2 text-amber-700 text-[13px] font-semibold">
          <AlertTriangle size={16} /> {error}
        </div>
      )}

      <div className="grid grid-cols-[320px_1fr] gap-0 border border-gray-200 rounded-xl overflow-hidden shadow-sm" style={{ height: '65vh' }}>
        {/* Left: Conversation list */}
        <div className="flex flex-col border-r border-gray-200 bg-white">
          {/* Search */}
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search user by name, email or Phone number..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && fetchConversations()}
                className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-[12px] font-semibold focus:outline-none focus:border-[#f05a1e]"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
            {loadingConvs ? (
              <div className="flex justify-center py-8"><Loader2 size={24} className="animate-spin text-[#f05a1e]" /></div>
            ) : conversations.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-[13px] font-semibold">No conversations found.</div>
            ) : conversations.map(conv => (
              <button
                key={conv._id}
                type="button"
                onClick={() => setSelectedConv(conv)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-gray-50 transition-colors ${selectedConv?._id === conv._id ? 'bg-orange-50 border-l-4 border-[#f05a1e]' : ''}`}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center text-white font-extrabold text-[14px] flex-shrink-0 overflow-hidden">
                  {conv.user?.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={conv.user.avatar} alt="" className="w-full h-full object-cover" />
                  ) : conv.user?.fullName?.[0]?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-extrabold text-black truncate">{conv.user?.fullName}</div>
                  <div className="text-[12px] font-semibold text-gray-400 truncate">{conv.lastMessage}</div>
                </div>
                {conv.unreadCount > 0 && (
                  <span className="w-5 h-5 bg-[#f05a1e] rounded-full text-white text-[10px] font-extrabold flex items-center justify-center flex-shrink-0">
                    {conv.unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Conversation pagination */}
          <div className="px-4 py-3 border-t border-gray-100">
            <div className="text-[11px] font-semibold text-gray-400 mb-2">Showing {Math.min(conversations.length, PAGE_SIZE)} of {convTotal} Messages</div>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => setConvPage(p => Math.max(1, p - 1))} disabled={convPage === 1} className="p-1 border border-gray-200 rounded disabled:opacity-40 hover:bg-gray-50"><ChevronLeft size={13} /></button>
              {[1, 2].filter(p => p <= totalConvPages).map(p => (
                <button key={p} type="button" onClick={() => setConvPage(p)} className={`w-6 h-6 rounded text-[11px] font-extrabold ${convPage === p ? 'bg-[#f05a1e] text-white' : 'border border-gray-200 text-gray-600'}`}>{p}</button>
              ))}
              <button type="button" onClick={() => setConvPage(p => Math.min(totalConvPages, p + 1))} disabled={convPage === totalConvPages} className="p-1 border border-gray-200 rounded disabled:opacity-40 hover:bg-gray-50"><ChevronRight size={13} /></button>
            </div>
          </div>
        </div>

        {/* Right: Message thread */}
        <div className="flex flex-col bg-white">
          {!selectedConv ? (
            <div className="flex-1 flex items-center justify-center text-gray-400 font-semibold text-[14px]">
              Select a conversation to view messages
            </div>
          ) : (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {loadingMessages ? (
                  <div className="flex justify-center py-8"><Loader2 size={24} className="animate-spin text-[#f05a1e]" /></div>
                ) : (
                  groupMessagesByDate(messages).map(group => (
                    <div key={group.date}>
                      {/* Date separator */}
                      <div className="flex items-center justify-center mb-4">
                        <span className="text-[12px] font-bold text-gray-400 bg-gray-50 px-4 py-1 rounded-full">{group.date}</span>
                      </div>
                      <div className="space-y-4">
                        {group.messages.map(msg => (
                          <div key={msg._id} className={`flex items-start gap-3 ${msg.sender === 'admin' ? 'flex-row-reverse' : ''}`}>
                            {msg.sender !== 'admin' && (
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center text-white font-extrabold text-[12px] flex-shrink-0">
                                {selectedConv.user.fullName[0]?.toUpperCase()}
                              </div>
                            )}
                            {msg.sender === 'admin' && (
                              <div className="w-8 h-8 rounded-full bg-[#f05a1e] flex items-center justify-center text-white flex-shrink-0">
                                <span className="text-[10px] font-extrabold">AS</span>
                              </div>
                            )}
                            <div className={`max-w-[70%] ${msg.sender === 'admin' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                              {msg.sender === 'admin' && (
                                <div className="flex items-center gap-1.5 self-end">
                                  <span className="text-[12px] font-extrabold text-black">Admin Support</span>
                                  <span className="text-[10px] text-green-500">✓</span>
                                </div>
                              )}
                              {msg.sender !== 'admin' && (
                                <span className="text-[12px] font-extrabold text-black">{selectedConv.user.fullName}</span>
                              )}
                              <div className={`px-4 py-2.5 rounded-2xl text-[13px] font-semibold ${msg.sender === 'admin' ? 'bg-[#f0f0f0] text-black rounded-tr-none' : 'bg-[#f9f0eb] text-black rounded-tl-none'}`}>
                                {msg.content}
                              </div>
                              <span className="text-[10px] text-gray-400 font-semibold">
                                {new Date(msg.createdAt).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
                                {msg.sender === 'admin' && ' ✓✓'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message input */}
              <div className="border-t border-gray-100 p-4">
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Type Message...."
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                    className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-[13px] font-semibold focus:outline-none focus:border-[#f05a1e]"
                  />
                  <button
                    type="button"
                    onClick={handleSend}
                    disabled={sending || !newMessage.trim()}
                    className="w-12 h-12 bg-[#f05a1e] hover:bg-[#d84e18] disabled:opacity-50 rounded-xl flex items-center justify-center text-white transition-colors flex-shrink-0"
                  >
                    {sending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                  </button>
                </div>
                <button type="button" aria-label="Attach link" className="mt-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <LinkIcon size={18} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
