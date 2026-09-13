import React from 'react';
import { Send, Terminal } from 'lucide-react';

export const TelegramLinkWidget: React.FC = () => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl mb-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
            <Send className="w-7 h-7 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white">Bot de Telegram Oficial</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold border border-cyan-500/20">
                Node.js + Telegraf
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 max-w-xl">
              Código fuente completo listo para producción. Ejecuta este Bot directamente en Telegram con soporte para inline keyboards y respuestas automáticas.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300 flex items-center gap-2 w-full sm:w-auto">
            <Terminal className="w-4 h-4 text-slate-500" />
            <span>npx ts-node bot/index.ts</span>
          </div>

          <a
            href="https://t.me/BotFather"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
          >
            <Send className="w-4 h-4" />
            <span>Conectar en Telegram</span>
          </a>
        </div>

      </div>
    </div>
  );
};
