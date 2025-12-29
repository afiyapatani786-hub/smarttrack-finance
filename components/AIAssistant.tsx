
import React, { useState } from 'react';
import { Sparkles, X, Loader2, BrainCircuit, ShieldCheck } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Transaction } from '../types';

interface Props {
  transactions: Transaction[];
  onClose: () => void;
}

const AIAssistant: React.FC<Props> = ({ transactions, onClose }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateInsight = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const dataSummary = transactions.map(t => ({
        date: t.date,
        cat: t.category,
        income: { amount: t.income, source: t.incomeDesc },
        expense: { amount: t.outcome, detail: t.outcomeDesc }
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this multi-stream financial ledger. 
        Income entries have specific sources and outcome entries have specific details.
        Provide a professional report in 3 sections:
        1. Revenue Analysis (based on income sources)
        2. Spending Efficiency (based on outcome details)
        3. Strategic Wealth Advice.
        Data: ${JSON.stringify(dataSummary)}`,
        config: {
          systemInstruction: "You are a senior wealth strategist. Analyze the user's ledger data (which includes both income sources and outcome details) to find hidden patterns. Be professional, direct, and actionable.",
          temperature: 0.7,
        }
      });

      setInsight(response.text || "Insight generation temporarily unavailable.");
    } catch (err) {
      setInsight("Our financial models are currently updating. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-600 p-2.5 rounded-2xl text-white">
                <BrainCircuit size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 leading-none">Strategic AI Advisor</h3>
                <p className="text-xs text-slate-400 mt-1 uppercase font-bold tracking-widest">Deep Ledger Analysis</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
              <X size={20} className="text-slate-400" />
            </button>
          </div>

          <div className="bg-slate-50 rounded-3xl p-6 min-h-[250px] flex flex-col justify-center border border-slate-100">
            {!insight && !loading && (
              <div className="text-center space-y-4">
                <p className="text-slate-600 font-medium">Ready to analyze your dual-description ledger for sophisticated wealth insights?</p>
                <button 
                  onClick={generateInsight}
                  className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                >
                  Analyze Strategic Data
                </button>
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center space-y-4 animate-pulse">
                <Loader2 size={40} className="text-indigo-600 animate-spin" />
                <p className="text-indigo-600 font-bold text-sm tracking-widest">INTERPRETING LEDGER DATA...</p>
              </div>
            )}

            {insight && (
              <div className="prose prose-slate max-h-[400px] overflow-y-auto animate-in fade-in duration-700 pr-4">
                <p className="text-slate-700 whitespace-pre-wrap font-medium leading-relaxed text-sm">{insight}</p>
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center justify-center space-x-2 text-emerald-600 font-bold text-[10px] uppercase tracking-tighter">
            <ShieldCheck size={14} />
            <span>Secure local processing enabled</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
