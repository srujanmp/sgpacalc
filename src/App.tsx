/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, GraduationCap, BookOpen, CheckCircle2, AlertCircle, Info } from 'lucide-react';

// Semester credits based on the provided data
const SEM_CREDITS = [19, 21, 20, 24, 17];

// 6th Semester subjects and their credits
const SEM6_SUBJECTS = [
  { id: 'ins', name: 'Information Network Security', credits: 4 },
  { id: 'atc', name: 'Automata Theory & Computability', credits: 3 },
  { id: 'me', name: 'Micro-Electronics', credits: 3 },
  { id: 'maths', name: 'Mathematics', credits: 3 },
  { id: 'adhoc', name: 'Ad-hoc Networks', credits: 3 },
  { id: 'cv', name: 'Computer Vision', credits: 3 },
  { id: 'pso', name: 'Problem Solving Optimization', credits: 1 },
  { id: 'esd', name: 'Embedded System Design', credits: 1 },
  { id: 'ls', name: 'Life Skills', credits: 1 },
  { id: 'ipr', name: 'Intellectual Property Rights', credits: 1 },
  { id: 'scr', name: 'Scripting Languages', credits: 1 },
];

const SEM6_TOTAL_CREDITS = SEM6_SUBJECTS.reduce((acc, sub) => acc + sub.credits, 0);

// Grade point calculation based on marks
const getGradePoint = (marks: number) => {
  if (marks >= 90) return 10;
  if (marks >= 80) return 9;
  if (marks >= 70) return 8;
  if (marks >= 60) return 7;
  if (marks >= 50) return 6;
  if (marks >= 45) return 5;
  if (marks >= 40) return 4;
  return 0;
};

export default function App() {
  const [sgpas, setSgpas] = useState<string[]>(['', '', '', '', '']);
  const [marks, setMarks] = useState<Record<string, string>>(
    SEM6_SUBJECTS.reduce((acc, sub) => ({ ...acc, [sub.id]: '' }), {})
  );

  const results = useMemo(() => {
    // Calculate Sem 1-5 total credit points
    let totalCreditPoints1to5 = 0;
    let totalCredits1to5 = 0;
    let validSemsCount = 0;

    sgpas.forEach((sgpa, index) => {
      const val = parseFloat(sgpa);
      if (!isNaN(val) && val >= 0 && val <= 10) {
        totalCreditPoints1to5 += val * SEM_CREDITS[index];
        totalCredits1to5 += SEM_CREDITS[index];
        validSemsCount++;
      }
    });

    // Calculate Sem 6 SGPA
    let sem6CreditPoints = 0;
    let sem6FilledCount = 0;
    
    SEM6_SUBJECTS.forEach((sub) => {
      const mark = parseFloat(marks[sub.id]);
      if (!isNaN(mark) && mark >= 0 && mark <= 100) {
        sem6CreditPoints += getGradePoint(mark) * sub.credits;
        sem6FilledCount++;
      }
    });

    const sem6Sgpa = sem6CreditPoints / SEM6_TOTAL_CREDITS;
    const totalCredits = totalCredits1to5 + (sem6FilledCount === SEM6_SUBJECTS.length ? SEM6_TOTAL_CREDITS : 0);
    const totalCreditPoints = totalCreditPoints1to5 + (sem6FilledCount === SEM6_SUBJECTS.length ? sem6CreditPoints : 0);

    const cgpa = totalCredits > 0 ? totalCreditPoints / totalCredits : 0;

    return {
      cgpa: cgpa.toFixed(2),
      sem6Sgpa: sem6Sgpa.toFixed(2),
      isSem6Complete: sem6FilledCount === SEM6_SUBJECTS.length,
      validSemsCount,
      totalCredits
    };
  }, [sgpas, marks]);

  const handleSgpaChange = (index: number, value: string) => {
    const newSgpas = [...sgpas];
    newSgpas[index] = value;
    setSgpas(newSgpas);
  };

  const handleMarkChange = (id: string, value: string) => {
    setMarks(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#141414] font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="w-8 h-8 text-[#5A5A40]" />
              <span className="text-xs uppercase tracking-widest font-semibold opacity-50">ISE Academic Portal</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif italic tracking-tight leading-none">
              CGPA <span className="text-[#5A5A40]">Calculator</span>
            </h1>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-black/5 flex flex-col items-center justify-center min-w-[200px]">
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-1">Overall CGPA</span>
            <motion.span 
              key={results.cgpa}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-6xl font-serif italic text-[#5A5A40]"
            >
              {results.cgpa}
            </motion.span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Semesters 1-5 */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-black/10 pb-4">
              <Calculator className="w-5 h-5 opacity-50" />
              <h2 className="text-xl font-serif italic">Past Semesters (1-5)</h2>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {sgpas.map((sgpa, index) => (
                <div key={index} className="group flex items-center gap-4 bg-white p-4 rounded-2xl border border-black/5 hover:border-[#5A5A40]/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-[#F5F5F0] flex items-center justify-center text-xs font-bold opacity-40">
                    0{index + 1}
                  </div>
                  <div className="flex-1">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 block mb-1">Semester {index + 1} SGPA</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max="10"
                      placeholder="Enter SGPA (e.g. 8.37)"
                      value={sgpa}
                      onChange={(e) => handleSgpaChange(index, e.target.value)}
                      className="w-full bg-transparent text-xl font-serif italic focus:outline-none placeholder:opacity-20"
                    />
                  </div>
                  <div className="text-[10px] opacity-30 font-mono">
                    {SEM_CREDITS[index]} Credits
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Semester 6 */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-black/10 pb-4 justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 opacity-50" />
                <h2 className="text-xl font-serif italic">Current Semester (6)</h2>
              </div>
              <div className="text-[10px] uppercase tracking-widest font-bold opacity-40">
                {SEM6_TOTAL_CREDITS} Credits Total
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-black/5 space-y-4">
              <div className="max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {SEM6_SUBJECTS.map((sub) => (
                  <div key={sub.id} className="flex items-center justify-between py-3 border-b border-black/5 last:border-0">
                    <div className="flex-1 pr-4">
                      <h3 className="text-sm font-medium leading-tight">{sub.name}</h3>
                      <span className="text-[10px] uppercase tracking-widest font-bold opacity-30">{sub.credits} Credits</span>
                    </div>
                    <div className="w-24">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="Marks"
                        value={marks[sub.id]}
                        onChange={(e) => handleMarkChange(sub.id, e.target.value)}
                        className="w-full bg-[#F5F5F0] rounded-xl px-3 py-2 text-right font-mono text-sm focus:ring-1 focus:ring-[#5A5A40] focus:outline-none transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 mt-4 border-t border-black/10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#5A5A40]">
                  {results.isSem6Complete ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <AlertCircle className="w-4 h-4 opacity-30" />
                  )}
                  <span className="text-xs font-semibold">
                    {results.isSem6Complete ? 'Sem 6 Complete' : 'Incomplete Data'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-widest font-bold opacity-40 block">Sem 6 SGPA</span>
                  <span className="text-2xl font-serif italic text-[#5A5A40]">{results.sem6Sgpa}</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Info */}
        <footer className="mt-16 pt-8 border-t border-black/10 text-center">
          <div className="inline-flex items-center gap-4 bg-white/50 px-6 py-3 rounded-full border border-black/5 text-[11px] font-medium opacity-60">
            <div className="flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" />
              <span>Calculation based on {results.totalCredits} total credits</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-black/20" />
            <span>ISE Department Standard</span>
          </div>
          <p className="mt-6 text-[10px] uppercase tracking-[0.2em] font-bold opacity-20">
            Designed for NMAM Institute of Technology
          </p>
        </footer>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  );
}
