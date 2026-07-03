import React, { useState, useRef } from 'react';
import { 
  MessageSquare, FileText, FolderOpen, BarChart2, 
  Settings, HelpCircle, Send, Paperclip, 
  ChevronRight, Share, ThumbsUp, ThumbsDown
} from 'lucide-react';
import { uploadDocument, queryDocument } from './services/api';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [currentSources, setCurrentSources] = useState([]);
  
  const fileInputRef = useRef(null);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg = { role: 'user', content: inputValue };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const data = await queryDocument(userMsg.content);
      const botMsg = { role: 'assistant', content: data.answer };
      setMessages((prev) => [...prev, botMsg]);
      setCurrentSources(data.sources); 
    } catch (error) {
      console.error("Query Error:", error);
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error fetching the answer.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
      await uploadDocument(file);
      alert(`Successfully processed: ${file.name}`);
    } catch (error) {
      console.error("Upload Error:", error);
      alert("Failed to upload document.");
    } finally {
      setIsUploading(false);
      e.target.value = null; 
    }
  };

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden font-sans text-gray-800">
      
      {/* 1. LEFT SIDEBAR */}
      <div className="w-64 bg-[#0B132B] text-white flex flex-col justify-between py-6 px-4">
        <div>
          <div className="flex items-center gap-3 px-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              {/* Logo Placeholder */}
              <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
            </div>
            <span className="font-semibold text-lg">Re-search</span>
          </div>

          <button className="w-full bg-primary hover:bg-blue-700 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 mb-6 transition-colors">
            <span className="text-xl leading-none mb-1">+</span> New Chat
          </button>

          <nav className="space-y-1">
            <NavItem icon={<MessageSquare size={18} />} label="Chats" active />
            <NavItem icon={<FileText size={18} />} label="Documents" />
            <NavItem icon={<FolderOpen size={18} />} label="Collections" />
            <NavItem icon={<BarChart2 size={18} />} label="Analytics" />
            <NavItem icon={<HelpCircle size={18} />} label="Feedback" />
            <NavItem icon={<Settings size={18} />} label="Settings" />
          </nav>
        </div>

        <div>
          <div className="bg-[#1A233A] p-4 rounded-xl mb-4 border border-gray-700">
            <div className="flex items-center gap-2 text-primary font-medium text-sm mb-2">
              <span>★</span> Pro Plan
            </div>
            <p className="text-xs text-gray-400 mb-3">Upload more docs and unlock advanced features.</p>
            <button className="w-full bg-primary hover:bg-blue-700 text-white text-sm py-2 rounded-lg transition-colors">
              Upgrade Plan
            </button>
          </div>
          
          <div className="flex items-center gap-3 px-2 cursor-pointer hover:bg-gray-800 p-2 rounded-lg transition-colors">
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-sm font-medium">
              MM
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Mazahir Mehdi</p>
              <p className="text-xs text-gray-400 truncate">mazahirxy@gmail.com</p>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* 2. CHAT HISTORY PANEL */}
      <div className="w-72 border-r border-gray-200 bg-gray-50 flex flex-col">
        <div className="p-4 flex items-center justify-between border-b border-gray-200">
          <h2 className="font-semibold">Recent Chats</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-500 px-3 mb-2">Today</p>
            <HistoryItem label="What is the leave policy?" active />
            <HistoryItem label="How does remote work policy work?" />
          </div>
        </div>
      </div>

      {/* 3. MAIN CHAT AREA */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Top Header */}
        <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6">
          <h1 className="text-lg font-semibold">What is the leave policy?</h1>
          <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">
            <Share size={16} /> Share
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <p>Start a conversation to query your documents.</p>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div key={idx} className={`p-6 rounded-xl max-w-3xl border ${msg.role === 'user' ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-200 shadow-sm'}`}>
                <div className="flex items-center gap-3 mb-3">
                  {msg.role === 'user' ? (
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-xs text-white">RT</div>
                  ) : (
                    <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center text-xs text-white">★</div>
                  )}
                  <span className="font-semibold text-sm">{msg.role === 'user' ? 'You' : 'Assistant'}</span>
                </div>
                <div className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">
                  {msg.content}
                </div>
                
                {msg.role === 'assistant' && (
                  <div className="mt-4 flex items-center gap-4 text-gray-400 text-xs border-t border-gray-100 pt-3">
                    <span>Was this answer helpful?</span>
                    <button className="hover:text-gray-600"><ThumbsUp size={14} /></button>
                    <button className="hover:text-gray-600"><ThumbsDown size={14} /></button>
                  </div>
                )}
              </div>
            ))
          )}
          {isLoading && (
            <div className="p-6 text-sm text-gray-500 animate-pulse">Assistant is typing...</div>
          )}
        </div>

        {/* Input Box */}
        <div className="p-6 bg-white">
          <div className="max-w-4xl mx-auto relative border border-gray-300 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Re-search anything about your documents..."
              className="w-full pl-12 pr-12 py-4 rounded-xl outline-none text-sm"
            />
            
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              className="hidden" 
              accept=".pdf,.txt,.docx" 
            />
            
            <button 
              onClick={() => fileInputRef.current.click()}
              disabled={isUploading}
              className={`absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 ${isUploading ? 'animate-pulse' : ''}`}
              title="Upload Document"
            >
              <Paperclip size={20} />
            </button>

            <button 
              onClick={handleSend}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
          <div className="text-center text-xs text-gray-400 mt-2">
            Enter to send • Shift + Enter for new line
          </div>
        </div>
      </div>

      {/* 4. SOURCES PANEL */}
      <div className="w-80 border-l border-gray-200 bg-white flex flex-col">
        <div className="flex border-b border-gray-200">
          <button className="flex-1 py-4 text-sm font-medium border-b-2 border-primary text-primary">Sources</button>
          <button className="flex-1 py-4 text-sm font-medium text-gray-500 hover:text-gray-700">Chat Info</button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-5">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            Top Sources <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs">{currentSources.length}</span>
          </h3>
          
          {currentSources.length === 0 ? (
            <p className="text-sm text-gray-500 italic">No sources fetched yet.</p>
          ) : (
            <div className="space-y-3 mb-6">
              {currentSources.map((source, idx) => (
                <div key={idx} className="p-3 border border-gray-200 rounded-lg bg-gray-50 cursor-pointer hover:border-primary transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 text-primary rounded flex items-center justify-center text-xs font-bold shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-800 line-clamp-1">Extracted Document Chunk</p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">{source}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {currentSources.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold mb-3">Source Preview</h3>
              <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white">
                <p className="text-xs font-semibold mb-2 text-gray-800">Chunk Preview</p>
                <div className="text-xs text-gray-600 bg-[#FFFBEB] p-2 rounded leading-relaxed">
                  {currentSources[0]}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const NavItem = ({ icon, label, active }) => (
  <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? 'bg-[#1A233A] text-white' : 'text-gray-400 hover:bg-[#1A233A] hover:text-white'}`}>
    {icon}
    <span>{label}</span>
  </button>
);

const HistoryItem = ({ label, active }) => (
  <button className={`w-full text-left px-3 py-2 rounded-lg text-sm truncate transition-colors ${active ? 'bg-white shadow-sm border border-gray-200 text-primary font-medium' : 'text-gray-600 hover:bg-gray-100'}`}>
    {label}
  </button>
);