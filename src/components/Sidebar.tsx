import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, MessageSquare, FileCheck, Languages, Menu } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  files: Array<{ name: string; id: string }>;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFileRemove: (id: string) => void;
  activeMode: 'chat' | 'summary' | 'translate';
  onModeChange: (mode: 'chat' | 'summary' | 'translate') => void;
}

export default function Sidebar({
  isOpen,
  onToggle,
  files,
  onFileUpload,
  onFileRemove,
  activeMode,
  onModeChange
}: SidebarProps) {
  const modes = [
    { id: 'chat', icon: MessageSquare, label: 'Document Q&A', emoji: '📄' },
    { id: 'summary', icon: FileCheck, label: 'Summarization', emoji: '📝' },
    { id: 'translate', icon: Languages, label: 'Translation', emoji: '🌍' }
  ] as const;

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onToggle}
        className="fixed top-6 left-6 z-50 p-3 bg-slate-800 border border-slate-700 rounded-lg shadow-lg hover:bg-slate-700 transition-colors"
      >
        <Menu className="w-6 h-6 text-sky-400" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onToggle}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            <motion.aside
              initial={{ x: -400 }}
              animate={{ x: 0 }}
              exit={{ x: -400 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-80 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-700 shadow-2xl z-50 overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-bold text-white">ClauseClarity</h2>
                  <motion.button
                    whileHover={{ rotate: 90 }}
                    onClick={onToggle}
                    className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-slate-400" />
                  </motion.button>
                </div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="mb-8"
                >
                  <label className="block text-sm font-medium text-slate-300 mb-3">
                    Upload Documents
                  </label>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative border-2 border-dashed border-slate-600 rounded-lg p-6 text-center hover:border-sky-500 transition-colors cursor-pointer bg-slate-800/50"
                  >
                    <input
                      type="file"
                      accept=".pdf,.docx"
                      multiple
                      onChange={onFileUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <Upload className="w-8 h-8 text-sky-400 mx-auto mb-2" />
                    <p className="text-sm text-slate-400">
                      Click or drag files here
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      PDF or DOCX only
                    </p>
                  </motion.div>
                </motion.div>

                {files.length > 0 && (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-8"
                  >
                    <h3 className="text-sm font-medium text-slate-300 mb-3">
                      Uploaded Files ({files.length})
                    </h3>
                    <div className="space-y-2">
                      {files.map((file, idx) => (
                        <motion.div
                          key={file.id}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: -20, opacity: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center justify-between p-3 bg-slate-800 rounded-lg border border-slate-700 group"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <FileText className="w-4 h-4 text-sky-400 flex-shrink-0" />
                            <span className="text-sm text-slate-300 truncate">
                              {file.name}
                            </span>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => onFileRemove(file.id)}
                            className="p-1 hover:bg-red-500/20 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-4 h-4 text-red-400" />
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="text-sm font-medium text-slate-300 mb-3">
                    Select Mode
                  </h3>
                  <div className="space-y-2">
                    {modes.map((mode, idx) => (
                      <motion.button
                        key={mode.id}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 + idx * 0.1 }}
                        whileHover={{ x: 5 }}
                        onClick={() => onModeChange(mode.id)}
                        className={`w-full flex items-center gap-3 p-4 rounded-lg transition-all ${
                          activeMode === mode.id
                            ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/30'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        <span className="text-xl">{mode.emoji}</span>
                        <div className="flex-1 text-left">
                          <p className="text-sm font-medium">{mode.label}</p>
                        </div>
                        <mode.icon className="w-5 h-5" />
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
