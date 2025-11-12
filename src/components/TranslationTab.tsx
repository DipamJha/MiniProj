import { motion } from 'framer-motion';
import { Languages, Loader2, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface TranslationTabProps {
  onTranslate: (text: string, language: string) => void;
  isLoading: boolean;
  translation: string;
}

export default function TranslationTab({ onTranslate, isLoading, translation }: TranslationTabProps) {
  const [sourceText, setSourceText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('hindi');
  const [copied, setCopied] = useState(false);

  const languages = [
    { value: 'hindi', label: 'Hindi 🇮🇳', flag: '🇮🇳' },
    { value: 'marathi', label: 'Marathi 🇮🇳', flag: '🇮🇳' },
    { value: 'kannada', label: 'Kannada 🇮🇳', flag: '🇮🇳' }
  ];

  const handleTranslate = () => {
    if (sourceText.trim()) {
      onTranslate(sourceText, selectedLanguage);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(translation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <span>🌍</span> Legal Translation
        </h2>
        <p className="text-slate-400">
          Translate legal documents into regional languages
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col"
        >
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Source Text
          </label>
          <textarea
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="Enter legal text to translate..."
            className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent resize-none"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4"
          >
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Target Language
            </label>
            <div className="grid grid-cols-3 gap-2">
              {languages.map((lang, idx) => (
                <motion.button
                  key={lang.value}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedLanguage(lang.value)}
                  className={`p-3 rounded-lg font-medium transition-all ${
                    selectedLanguage === lang.value
                      ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/30'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  <div className="text-2xl mb-1">{lang.flag}</div>
                  <div className="text-xs">{lang.value.charAt(0).toUpperCase() + lang.value.slice(1)}</div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onClick={handleTranslate}
            disabled={!sourceText.trim() || isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-4 px-6 py-4 bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl text-white font-semibold flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-sky-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Translating...
              </>
            ) : (
              <>
                <Languages className="w-5 h-5" />
                Translate
              </>
            )}
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col"
        >
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-slate-300">
              Translation
            </label>
            {translation && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleCopy}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-400" />
                )}
              </motion.button>
            )}
          </div>

          <div className="flex-1 px-4 py-3 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-xl overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Languages className="w-12 h-12 text-sky-400" />
                </motion.div>
              </div>
            ) : translation ? (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-slate-300 leading-relaxed whitespace-pre-wrap"
              >
                {translation}
              </motion.p>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500 text-center">
                <div>
                  <Languages className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Translation will appear here</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
