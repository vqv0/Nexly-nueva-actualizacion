import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Search, ArrowLeft, Send, MoreVertical, Phone, Video, Image as ImageIcon, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Contact {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  avatar?: string;
}

interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  time: string;
}

interface MessagesPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MessagesPanel({ open, onOpenChange }: MessagesPanelProps) {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  const contacts: Contact[] = [
    {
      id: '1',
      name: 'María García',
      lastMessage: 'Hola! ¿Cómo estás?',
      time: '5 min',
      unread: 2,
      online: true,
    },
    {
      id: '2',
      name: 'Carlos Rodríguez',
      lastMessage: 'Nos vemos mañana',
      time: '1 h',
      unread: 0,
      online: true,
    },
    {
      id: '3',
      name: 'Ana López',
      lastMessage: 'Gracias por compartir!',
      time: '2 h',
      unread: 0,
      online: false,
    },
    {
      id: '4',
      name: 'Diego Martínez',
      lastMessage: 'Perfecto, confirmo',
      time: 'Ayer',
      unread: 1,
      online: false,
    },
  ];

  const handleContactClick = (contact: Contact) => {
    setSelectedContact(contact);
    setMessages([
      { id: '1', text: 'Hola! ¿Cómo estás?', sender: 'other', time: '10:30' },
      { id: '2', text: 'Todo bien! ¿Y tú?', sender: 'me', time: '10:32' },
      { id: '3', text: 'Genial! Te quería preguntar algo sobre el proyecto de mañana', sender: 'other', time: '10:33' },
    ]);
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'me',
      time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    };
    
    setMessages([...messages, newMessage]);
    setMessageText('');
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:w-[500px] p-0 border-l border-white/10 dark:bg-slate-900/95 backdrop-blur-2xl">
        <AnimatePresence mode="wait">
          {!selectedContact ? (
            <motion.div 
              key="contact-list"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col h-full"
            >
              <SheetHeader className="p-6 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <SheetTitle className="text-2xl font-black tracking-tight">Mensajes</SheetTitle>
                  <Button variant="ghost" size="icon" className="rounded-xl">
                    <MoreVertical className="w-5 h-5 text-slate-400" />
                  </Button>
                </div>
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                  <Input 
                    placeholder="Buscar chats..." 
                    className="pl-10 bg-slate-50 dark:bg-slate-800/50 border-0 rounded-2xl focus-visible:ring-2 focus-visible:ring-indigo-500/20 transition-all" 
                  />
                </div>
              </SheetHeader>

              <ScrollArea className="flex-1 px-2">
                <div className="p-2 space-y-1">
                  {contacts.map((contact, idx) => (
                    <motion.div
                      key={contact.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => handleContactClick(contact)}
                      className="group flex gap-4 p-4 rounded-[2rem] hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl hover:shadow-indigo-500/5 cursor-pointer transition-all duration-300 active:scale-95"
                    >
                      <div className="relative flex-shrink-0">
                        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[1.25rem] flex items-center justify-center shadow-lg overflow-hidden group-hover:scale-105 transition-transform duration-300">
                          <img 
                            src={`https://ui-avatars.com/api/?name=${contact.name}&background=transparent&color=fff`} 
                            alt={contact.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {contact.online && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-3 border-white dark:border-slate-900 rounded-full shadow-sm"></div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 py-1">
                        <div className="flex justify-between items-start mb-1">
                          <p className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {contact.name}
                          </p>
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                            {contact.time}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-sm text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                            {contact.lastMessage}
                          </p>
                          {contact.unread > 0 && (
                            <motion.span 
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="bg-indigo-600 text-white text-[10px] font-black rounded-xl px-2 py-0.5 shadow-lg shadow-indigo-500/30"
                            >
                              {contact.unread}
                            </motion.span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
            </motion.div>
          ) : (
            <motion.div 
              key="chat-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full flex flex-col bg-slate-50 dark:bg-slate-950/20"
            >
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedContact(null)}
                  className="rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                
                <div className="flex items-center gap-3 flex-1">
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md overflow-hidden">
                      <img 
                        src={`https://ui-avatars.com/api/?name=${selectedContact.name}&background=transparent&color=fff`} 
                        alt={selectedContact.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {selectedContact.online && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-900 dark:text-white">{selectedContact.name}</p>
                    <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">
                      {selectedContact.online ? 'En línea' : 'Fuera de línea'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Button variant="ghost" size="icon" className="rounded-xl"><Phone className="w-4 h-4 text-slate-400" /></Button>
                  <Button variant="ghost" size="icon" className="rounded-xl"><Video className="w-4 h-4 text-slate-400" /></Button>
                </div>
              </div>
              
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-6">
                  {messages.map((message, idx) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex flex-col ${message.sender === 'me' ? 'items-end' : 'items-start'} max-w-[80%]`}>
                        <div
                          className={`px-4 py-3 shadow-sm ${
                            message.sender === 'me'
                              ? 'bg-indigo-600 text-white rounded-2xl rounded-tr-none shadow-indigo-500/20'
                              : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-700'
                          }`}
                        >
                          <p className="text-[14px] leading-relaxed font-medium">{message.text}</p>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">
                          {message.time}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
              
              <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
                <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/80 rounded-[1.5rem] p-1.5 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
                  <Button variant="ghost" size="icon" className="rounded-full flex-shrink-0 text-slate-400"><ImageIcon className="w-5 h-5" /></Button>
                  <Button variant="ghost" size="icon" className="rounded-full flex-shrink-0 text-slate-400"><Smile className="w-5 h-5" /></Button>
                  <input
                    placeholder="Escribe un mensaje elegante..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 bg-transparent border-0 focus:ring-0 text-sm py-2 px-1 dark:text-white outline-none"
                  />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={handleSendMessage}
                    className="w-10 h-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/30 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  );
}
