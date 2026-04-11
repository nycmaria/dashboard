"use client";

import React, { useState } from 'react';
import { Brain, Search, RotateCcw, CheckCircle2 } from 'lucide-react';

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
    <div className="min-h-screen bg-[#92ABA3] text-[#242D3F] p-8 font-['Avenir',_Helvetica,_sans-serif]">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <header className="border-b border-[#242D3F]/20 pb-6">
          <h1 className="text-4xl font-bold tracking-tight">Curriculum & Systems Architecture</h1>
          <p className="mt-2 text-lg opacity-80">M Class Learning • Strategic Platform Advisory</p>
        </header>

        {/* Navigation */}
        <div className="flex space-x-2 border-b border-[#242D3F]/20 pb-px">
          <button 
            onClick={() => setActiveTab('matcher')} 
            className={`flex items-center px-6 py-3 rounded-t-lg transition-colors ${activeTab === 'matcher' ? 'bg-white font-bold text-[#242D3F]' : 'text-[#242D3F]/70 hover:bg-white/50'}`}
          >
            <Search className="w-5 h-5 mr-2" /> Platform Matcher
          </button>
          <button 
            onClick={() => setActiveTab('visualizer')} 
            className={`flex items-center px-6 py-3 rounded-t-lg transition-colors ${activeTab === 'visualizer' ? 'bg-white font-bold text-[#242D3F]' : 'text-[#242D3F]/70 hover:bg-white/50'}`}
          >
            <Brain className="w-5 h-5 mr-2" /> Cognitive Load
          </button>
        </div>

        <main className="bg-white rounded-xl p-8 shadow-2xl">
          {activeTab === 'matcher' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {step < questions.length ? (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-[#242D3F]">{questions[step].title}</h2>
                    <span className="text-[#242D3F]/60 font-medium text-sm border border-[#242D3F]/20 rounded-full px-3 py-1 bg-[#cae1db]/20">Step {step + 1} of {questions.length}</span>
                  </div>
                  <div className="grid gap-4 mt-6">
                    {questions[step].options.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setAnswers({ ...answers, [questions[step].id]: opt.value });
                          setStep(step + 1);
                        }}
                        className="flex flex-col p-5 text-left border-2 border-[#cae1db]/50 rounded-lg hover:border-[#92ABA3] hover:bg-[#cae1db]/20 transition-all group"
                      >
                        <span className="text-xl font-bold text-[#242D3F] mb-1">{opt.label}</span>
                        <span className="text-base text-[#242D3F]/70">{opt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-6 py-10 bg-[#cae1db]/20 rounded-xl border border-[#cae1db]">
                  <div className="inline-flex p-4 bg-white border-2 border-[#92ABA3] rounded-full mb-4 shadow-sm">
                    <CheckCircle2 className="w-12 h-12 text-[#92ABA3]" />
                  </div>
                  <h2 className="text-3xl font-bold text-[#242D3F]">Your Best Fit: {getMatch().name}</h2>
                  <p className="text-[#242D3F]/80 max-w-md mx-auto text-lg">{getMatch().reason}</p>
                  <button 
                    onClick={() => {setStep(0); setAnswers({goal:'', scale:'', tech:''})}}
                    className="flex items-center mx-auto mt-8 px-8 py-3 bg-[#242D3F] hover:bg-[#92ABA3] text-white font-bold rounded-full transition-colors shadow-md"
                  >
                    <RotateCcw className="w-5 h-5 mr-2" /> Start Over
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'visualizer' && (
            <div className="py-20 text-center">
              <h2 className="text-2xl font-bold text-[#242D3F] mb-2">Cognitive Load Visualizer</h2>
              <p className="text-[#242D3F]/70">Content section transitioning to light mode...</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}