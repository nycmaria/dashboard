"use client";

import React, { useState } from 'react';
import { Brain, Cpu, Layers, Search, ChevronRight, RotateCcw, CheckCircle2 } from 'lucide-react';

export default function PortfolioDashboard() {
  const [activeTab, setActiveTab] = useState('matcher');
  
  // Decision Tool State
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ goal: '', scale: '', tech: '' });

  const questions = [
    {
      id: 'goal',
      title: 'What is your primary goal?',
      options: [
        { label: 'Selling & Marketing', value: 'marketing', desc: 'I need funnels, email marketing, and sales pages.' },
        { label: 'Deep Education', value: 'education', desc: 'I need interactive video, testing, and certifications.' },
        { label: 'Community & Coaching', value: 'community', desc: 'I want members to talk to each other and attend live events.' }
      ]
    },
    {
      id: 'scale',
      title: 'What is your target scale?',
      options: [
        { label: 'Solopreneur / Boutique', value: 'small', desc: 'I want ease of use and low monthly overhead.' },
        { label: 'Corporate / Enterprise', value: 'large', desc: 'I need robust reporting, SCORM, and white-labeling.' }
      ]
    }
  ];

  const getMatch = () => {
    if (answers.goal === 'marketing') return { name: 'Kajabi or Kartra', reason: 'Best-in-class marketing automation and sales funnels.' };
    if (answers.goal === 'education' && answers.scale === 'large') return { name: 'LearnWorlds or Absorb LMS', reason: 'Top-tier compliance, SCORM support, and advanced assessments.' };
    if (answers.goal === 'education') return { name: 'Thinkific or Teachable', reason: 'Reliable course delivery with a focus on student experience.' };
    if (answers.goal === 'community') return { name: 'Mighty Networks', reason: 'Unrivaled engagement features and native community apps.' };
    return { name: 'Podia or Gumroad', reason: 'The simplest path to selling digital products quickly.' };
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <header className="border-b border-slate-800 pb-6">
          <h1 className="text-4xl font-bold text-white tracking-tight">Curriculum & Systems Architecture</h1>
          <p className="text-slate-400 mt-2 text-lg">M Class Learning • Strategic Platform Advisory</p>
        </header>

        {/* Navigation */}
        <div className="flex space-x-4 border-b border-slate-800 pb-px">
          <button onClick={() => setActiveTab('matcher')} className={`flex items-center px-4 py-2 border-b-2 transition-colors ${activeTab === 'matcher' ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
            <Search className="w-5 h-5 mr-2" /> Platform Matcher
          </button>
          <button onClick={() => setActiveTab('visualizer')} className={`flex items-center px-4 py-2 border-b-2 transition-colors ${activeTab === 'visualizer' ? 'border-purple-500 text-purple-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}>
            <Brain className="w-5 h-5 mr-2" /> Cognitive Load
          </button>
        </div>

        <main className="bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-2xl">
          {activeTab === 'matcher' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {step < questions.length ? (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-semibold text-white">{questions[step].title}</h2>
                    <span className="text-slate-500 text-sm">Step {step + 1} of {questions.length}</span>
                  </div>
                  <div className="grid gap-4">
                    {questions[step].options.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setAnswers({ ...answers, [questions[step].id]: opt.value });
                          setStep(step + 1);
                        }}
                        className="flex flex-col p-4 text-left border border-slate-700 rounded-lg hover:border-cyan-500 hover:bg-slate-800 transition-all group"
                      >
                        <span className="text-lg font-medium text-slate-200 group-hover:text-cyan-400">{opt.label}</span>
                        <span className="text-sm text-slate-500">{opt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-6 py-8">
                  <div className="inline-flex p-4 bg-emerald-900/30 border border-emerald-500/50 rounded-full mb-4">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                  </div>
                  <h2 className="text-3xl font-bold text-white">Your Best Fit: {getMatch().name}</h2>
                  <p className="text-slate-400 max-w-md mx-auto">{getMatch().reason}</p>
                  <button 
                    onClick={() => {setStep(0); setAnswers({goal:'', scale:'', tech:''})}}
                    className="flex items-center mx-auto px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" /> Start Over
                  </button>
                </div>
              )}
            </div>
          )}

          {/* (Previous Cognitive Load code would go here in an 'else if') */}
          {activeTab === 'visualizer' && <p className="text-slate-400 text-center py-20">Cognitive Load Visualizer Content Active...</p>}
        </main>
      </div>
    </div>
  );
}