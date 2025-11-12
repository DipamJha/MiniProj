import { useState } from 'react';
import { motion } from 'framer-motion';
import { Scale } from 'lucide-react';
import Sidebar from './Sidebar';
import ChatInterface from './ChatInterface';
import SummaryTab from './SummaryTab';
import TranslationTab from './TranslationTab';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface UploadedFile {
  name: string;
  id: string;
}

export default function MainApp() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeMode, setActiveMode] = useState<'chat' | 'summary' | 'translate'>('chat');
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  const [summary, setSummary] = useState('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);

  const [translation, setTranslation] = useState('');
  const [isTranslationLoading, setIsTranslationLoading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = Array.from(e.target.files || []);
    const newFiles = uploadedFiles.map(file => ({
      name: file.name,
      id: Math.random().toString(36).substr(2, 9)
    }));
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleFileRemove = (id: string) => {
    setFiles(prev => prev.filter(file => file.id !== id));
  };

  const handleSendMessage = async (message: string) => {
    const userMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      text: message,
      sender: 'user',
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsChatLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const aiMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      text: `Based on the uploaded documents, here's what I found regarding "${message}":\n\nThis is a simulated AI response. In the production version, this would analyze your documents using Google Gemini API and provide detailed legal insights.`,
      sender: 'ai',
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, aiMessage]);
    setIsChatLoading(false);
  };

  const handleGenerateSummary = async (instructions: string) => {
    setIsSummaryLoading(true);
    setSummary('');

    await new Promise(resolve => setTimeout(resolve, 2000));

    setSummary(`Document Summary${instructions ? ` (${instructions})` : ''}:\n\nThis is a simulated summary of your legal documents. In production, this would use Google Gemini API to generate a comprehensive summary based on the content of your uploaded files.\n\nKey Points:\n• Important clause identification\n• Legal obligations overview\n• Critical deadlines and dates\n• Risk assessment\n\nThe AI would analyze all uploaded documents and provide detailed insights according to your custom instructions.`);
    setIsSummaryLoading(false);
  };

  const handleTranslate = async (text: string, language: string) => {
    setIsTranslationLoading(true);
    setTranslation('');

    await new Promise(resolve => setTimeout(resolve, 1800));

    const languageNames: Record<string, string> = {
      hindi: 'Hindi',
      marathi: 'Marathi',
      kannada: 'Kannada'
    };

    setTranslation(`Translation to ${languageNames[language]}:\n\n[Simulated ${languageNames[language]} translation would appear here]\n\nIn production, this would use Google Gemini API to accurately translate the legal text to ${languageNames[language]} while maintaining legal terminology and context.`);
    setIsTranslationLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        files={files}
        onFileUpload={handleFileUpload}
        onFileRemove={handleFileRemove}
        activeMode={activeMode}
        onModeChange={setActiveMode}
      />

      <div className="min-h-screen flex flex-col">
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 px-6 py-4"
        >
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-3 ml-16">
              <Scale className="w-6 h-6 text-sky-400" />
              <div>
                <h1 className="text-xl font-bold">ClauseClarity</h1>
                <p className="text-xs text-slate-400">Legal AI Assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 text-sm text-slate-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                AI Ready
              </div>
            </div>
          </div>
        </motion.header>

        <main className="flex-1 overflow-hidden">
          <motion.div
            key={activeMode}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {activeMode === 'chat' && (
              <ChatInterface
                messages={chatMessages}
                onSendMessage={handleSendMessage}
                isLoading={isChatLoading}
                inputValue={chatInput}
                onInputChange={setChatInput}
              />
            )}
            {activeMode === 'summary' && (
              <SummaryTab
                onGenerate={handleGenerateSummary}
                isLoading={isSummaryLoading}
                summary={summary}
              />
            )}
            {activeMode === 'translate' && (
              <TranslationTab
                onTranslate={handleTranslate}
                isLoading={isTranslationLoading}
                translation={translation}
              />
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
