'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Brain, MessageSquare, Mic, Camera, Send, ArrowLeft, MicOff, Video, VideoOff, RotateCcw, Download, Heart, Loader as Loader2, User, Bot, Volume2, VolumeX, CircleAlert as AlertCircle, CircleCheck as CheckCircle, Circle as XCircle, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/lib/supabase';
import type { Message } from '@/lib/supabase';

type Mode = 'chat' | 'voice' | 'camera';

const painSuggestions = [
  'I have lower back pain that gets worse when I sit for long periods',
  'My neck is stiff and I can\'t turn it fully to the right',
  'I have knee pain when climbing stairs',
  'My shoulder hurts when I lift my arm above my head',
  'I have wrist pain after typing for hours',
];

const aiResponses: Record<string, string> = {
  default: 'I understand you\'re experiencing pain. Can you tell me more specifically where the pain is located? Is it sharp, dull, or burning? And does it radiate to other areas?',
  back: 'For lower back pain, it\'s important to identify whether it\'s muscular or related to the spine. On a scale of 1-10, how would you rate the pain? Does it get worse in the morning or after prolonged sitting? I may need you to perform a simple movement test - can you slowly bend forward and tell me if the pain increases?',
  neck: 'Neck stiffness can be due to muscle tension, poor posture, or cervical issues. How long have you had this stiffness? Does it radiate down to your shoulder or arms? I\'d like you to try a gentle neck rotation - turn your head slowly to the right and tell me the point where you feel resistance or pain.',
  knee: 'Knee pain on stairs often indicates issues with the patellofemoral joint or meniscus. Does the pain occur going up stairs, going down, or both? Is there any swelling or clicking sensation? Can you squat down slightly and describe what you feel?',
  shoulder: 'Shoulder pain when lifting can indicate rotator cuff issues or impingement syndrome. Is the pain in the front, side, or back of the shoulder? Can you lift your arm to the side versus forward? Let me guide you through a simple assessment.',
  posture_good: 'Great! You\'re able to perform this movement correctly, which is a positive sign. Your range of motion appears to be within normal limits. Continue with the assessment exercises I\'ll provide.',
  posture_bad: 'Based on your difficulty with this posture test, I can identify some concerning patterns. This suggests potential issues that need professional attention. I\'m generating a detailed report for you.',
};

export default function AIAssistantPage() {
  const [mode, setMode] = useState<Mode>('chat');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m HealingMonk\'s AI Pain Assistant. I\'m here to help you understand and manage your pain. You can tell me about any body pain you\'re experiencing, and I\'ll ask follow-up questions to better understand your condition. How can I help you today?',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [currentPosture, setCurrentPosture] = useState<'none' | 'testing' | 'success' | 'fail'>('none');
  const [showReport, setShowReport] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  const getAIResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();
    if (lower.includes('back')) return aiResponses.back;
    if (lower.includes('neck')) return aiResponses.neck;
    if (lower.includes('knee')) return aiResponses.knee;
    if (lower.includes('shoulder')) return aiResponses.shoulder;
    if (lower.includes('posture') || lower.includes('yes') || lower.includes('can')) {
      setCurrentPosture('testing');
      return 'Please follow this posture test:\n\n1. Stand straight with feet shoulder-width apart\n2. Slowly raise your arms above your head\n3. Hold for 5 seconds\n4. Slowly lower your arms\n\nWere you able to complete this movement without significant pain? (Reply "yes" or "no")';
    }
    if (lower.includes('no') && currentPosture === 'testing') {
      setCurrentPosture('fail');
      setReportGenerated(true);
      return aiResponses.posture_bad + '\n\nI\'ve identified the following concerns:\n• Limited range of motion detected\n• Possible muscle imbalance\n• Recommend physiotherapy assessment\n\nClick "View Report" to see your detailed assessment.';
    }
    return aiResponses.default;
  };

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: getAIResponse(messageText),
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const toggleCamera = async () => {
    if (isCameraOn) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
        streamRef.current = null;
      }
      setIsCameraOn(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setIsCameraOn(true);

        const cameraMsg: Message = {
          id: Date.now().toString(),
          role: 'assistant',
          content: 'Camera is now active. I can see you! Please follow my posture instructions:\n\n1. Stand in front of the camera\n2. Make sure your full upper body is visible\n3. I\'ll guide you through specific movements to assess your condition\n\nAre you ready to start the posture assessment?',
          timestamp: new Date().toISOString(),
        };
        setMessages(prev => [...prev, cameraMsg]);
      } catch {
        const errMsg: Message = {
          id: Date.now().toString(),
          role: 'assistant',
          content: 'Camera access was denied or not available. Please enable camera permissions to use posture analysis.',
          timestamp: new Date().toISOString(),
        };
        setMessages(prev => [...prev, errMsg]);
      }
    }
  };

  const toggleVoice = () => {
    setIsListening(!isListening);
    if (!isListening) {
      const voiceMsg: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Voice mode activated. Please speak clearly about your pain. I\'m listening...',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, voiceMsg]);
      setTimeout(() => {
        setIsListening(false);
        sendMessage('I have lower back pain that radiates down my left leg when I stand for too long');
      }, 3000);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const resetChat = () => {
    setMessages([{
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m HealingMonk\'s AI Pain Assistant. How can I help you today?',
      timestamp: new Date().toISOString(),
    }]);
    setReportGenerated(false);
    setCurrentPosture('none');
    setShowReport(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-100 px-4 py-3 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-700">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div className="w-px h-5 bg-slate-200" />
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <Heart className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="font-bold text-slate-900">Healing<span className="text-orange-500">Monk</span></span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-xs text-green-600 font-medium">AI Online</span>
        </div>
      </header>

      <div className="max-w-5xl mx-auto p-4 sm:p-6">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-violet-100 mb-3">
            <Brain className="w-3.5 h-3.5" />
            AI Powered Pain Diagnostics
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Pain Assessment Assistant</h1>
          <p className="text-slate-500 text-sm mt-1">Chat, voice or camera-based pain diagnosis</p>
        </div>

        <div className="flex gap-2 justify-center mb-6">
          {[
            { key: 'chat', label: 'Chat', icon: MessageSquare },
            { key: 'voice', label: 'Voice', icon: Mic },
            { key: 'camera', label: 'Camera', icon: Camera },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setMode(key as Mode)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                mode === key
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-100'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-violet-500 rounded-xl flex items-center justify-center">
                    <Brain className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">AI Pain Assistant</p>
                    <p className="text-xs text-green-500">Online</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {reportGenerated && (
                    <Button
                      size="sm"
                      onClick={() => setShowReport(!showReport)}
                      className="bg-violet-500 hover:bg-violet-600 text-white rounded-xl text-xs gap-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      View Report
                    </Button>
                  )}
                  <button onClick={resetChat} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600">
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {mode === 'camera' && (
                <div className="bg-slate-900 relative">
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className={`w-full h-48 object-cover ${isCameraOn ? 'opacity-100' : 'opacity-0'}`}
                  />
                  {!isCameraOn && (
                    <div className="absolute inset-0 h-48 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Camera className="w-10 h-10 mx-auto mb-2 opacity-50" />
                        <p className="text-sm opacity-70">Camera is off</p>
                      </div>
                    </div>
                  )}
                  {isCameraOn && currentPosture === 'testing' && (
                    <div className="absolute top-3 left-3 right-3 bg-orange-500/90 rounded-xl p-2 text-white text-xs">
                      Posture analysis active - Follow the instructions on screen
                    </div>
                  )}
                  {isCameraOn && (
                    <div className="absolute bottom-3 right-3 flex gap-2">
                      <button
                        onClick={() => setIsMuted(!isMuted)}
                        className="w-8 h-8 bg-black/50 rounded-lg flex items-center justify-center text-white hover:bg-black/70"
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="h-80 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      msg.role === 'user' ? 'bg-orange-500' : 'bg-violet-500'
                    }`}>
                      {msg.role === 'user' ? (
                        <User className="w-4 h-4 text-white" />
                      ) : (
                        <Bot className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className={`max-w-xs lg:max-w-sm ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                      <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === 'user'
                          ? 'bg-orange-500 text-white rounded-tr-none'
                          : 'bg-slate-50 text-slate-700 rounded-tl-none border border-slate-100'
                      }`}>
                        {msg.content}
                      </div>
                      <span className="text-xs text-slate-400 mt-1">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-violet-500 rounded-xl flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-none px-4 py-3">
                      <div className="flex gap-1">
                        {[0, 1, 2].map(i => (
                          <div
                            key={i}
                            className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                            style={{ animationDelay: `${i * 0.15}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-4 border-t border-slate-100">
                {mode === 'chat' && (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Describe your pain..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className="rounded-xl border-slate-200 focus:border-orange-400"
                    />
                    <Button
                      onClick={() => sendMessage()}
                      disabled={!input.trim() || isTyping}
                      className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-4 shrink-0"
                    >
                      {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    </Button>
                  </div>
                )}

                {mode === 'voice' && (
                  <div className="flex flex-col items-center gap-3">
                    <button
                      onClick={toggleVoice}
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                        isListening
                          ? 'bg-red-500 shadow-lg shadow-red-200 scale-110 animate-pulse'
                          : 'bg-orange-500 shadow-lg shadow-orange-200 hover:scale-105'
                      }`}
                    >
                      {isListening ? <MicOff className="w-7 h-7 text-white" /> : <Mic className="w-7 h-7 text-white" />}
                    </button>
                    <p className="text-sm text-slate-500">
                      {isListening ? 'Listening... Speak now' : 'Tap to start speaking'}
                    </p>
                    {isListening && (
                      <div className="flex gap-1 items-end h-6">
                        {[...Array(8)].map((_, i) => (
                          <div
                            key={i}
                            className="w-1.5 bg-orange-500 rounded-full animate-bounce"
                            style={{
                              height: `${Math.random() * 20 + 6}px`,
                              animationDelay: `${i * 0.1}s`,
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {mode === 'camera' && (
                  <div className="flex gap-2 justify-center">
                    <Button
                      onClick={toggleCamera}
                      variant={isCameraOn ? 'destructive' : 'default'}
                      className={`rounded-xl gap-2 ${!isCameraOn ? 'bg-orange-500 hover:bg-orange-600' : ''}`}
                    >
                      {isCameraOn ? <><VideoOff className="w-4 h-4" /> Stop Camera</> : <><Video className="w-4 h-4" /> Start Camera</>}
                    </Button>
                    {isCameraOn && (
                      <>
                        <Button onClick={() => sendMessage('I can perform the posture correctly')} variant="outline" className="rounded-xl gap-2 border-green-200 text-green-600 hover:bg-green-50">
                          <CheckCircle className="w-4 h-4" /> Can do it
                        </Button>
                        <Button onClick={() => sendMessage('no, I cannot perform this posture correctly')} variant="outline" className="rounded-xl gap-2 border-red-200 text-red-600 hover:bg-red-50">
                          <XCircle className="w-4 h-4" /> Cannot do it
                        </Button>
                      </>
                    )}
                  </div>
                )}

                {mode === 'chat' && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {painSuggestions.slice(0, 2).map((s, i) => (
                      <button
                        key={i}
                        onClick={() => sendMessage(s)}
                        className="text-xs px-3 py-1.5 bg-slate-50 text-slate-600 rounded-xl hover:bg-orange-50 hover:text-orange-600 border border-slate-200 hover:border-orange-200 transition-colors"
                      >
                        {s.length > 40 ? s.slice(0, 40) + '...' : s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="font-semibold text-slate-900 text-sm mb-4">Quick Pain Areas</h3>
              <div className="grid grid-cols-2 gap-2">
                {['Neck', 'Shoulder', 'Back', 'Knee', 'Hip', 'Wrist', 'Ankle', 'Elbow'].map((area) => (
                  <button
                    key={area}
                    onClick={() => sendMessage(`I have pain in my ${area.toLowerCase()}`)}
                    className="text-xs px-3 py-2 bg-slate-50 text-slate-700 rounded-xl hover:bg-orange-50 hover:text-orange-600 border border-transparent hover:border-orange-200 font-medium transition-all"
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            {showReport && (
              <div className="bg-white rounded-2xl border border-violet-200 shadow-sm p-5">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4 text-violet-500" />
                  <h3 className="font-semibold text-slate-900 text-sm">Pain Assessment Report</h3>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between p-2 bg-slate-50 rounded-lg">
                    <span className="text-slate-500">Pain Area</span>
                    <span className="font-semibold text-slate-900">Lower Back / Shoulder</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-50 rounded-lg">
                    <span className="text-slate-500">Severity</span>
                    <span className="font-semibold text-orange-600">Moderate (6/10)</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-50 rounded-lg">
                    <span className="text-slate-500">Likely Cause</span>
                    <span className="font-semibold text-slate-900">Muscle strain</span>
                  </div>
                  <div className="p-3 bg-violet-50 rounded-xl border border-violet-100">
                    <p className="text-violet-700 font-semibold mb-1">Recommendations</p>
                    <ul className="space-y-1 text-violet-600">
                      <li>• Book a session with a physiotherapist</li>
                      <li>• Apply ice/heat therapy</li>
                      <li>• Avoid heavy lifting</li>
                      <li>• Gentle stretching exercises</li>
                    </ul>
                  </div>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs gap-2">
                    <Download className="w-3.5 h-3.5" /> Download Full Report
                  </Button>
                  <Link href="/signup">
                    <Button variant="outline" className="w-full rounded-xl text-xs border-violet-200 text-violet-600 hover:bg-violet-50">
                      Book Doctor Session
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl border border-orange-200 p-5">
              <AlertCircle className="w-5 h-5 text-orange-500 mb-2" />
              <h4 className="font-semibold text-slate-900 text-sm mb-1">Medical Disclaimer</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                This AI provides general information only and is not a substitute for professional medical advice. Always consult a qualified physiotherapist for proper diagnosis and treatment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
