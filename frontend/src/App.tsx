import React, { useState, useEffect, useRef } from 'react';
import {
  Mic, Send, Camera, Bell, Workflow, Settings as SettingsIcon,
  Layers, Volume2, Sparkles, AlertCircle, ShieldAlert, Cpu, User, LogIn, Sliders, Brain
} from 'lucide-react';
import { wsService } from './services/websocket';
import { ChatMessage, AssistantState } from './types';
import { LiveClock } from './components/LiveClock';
import { AudioWaveform } from './components/AudioWaveform';
import { ChatView } from './components/ChatView';
import { CameraHUD } from './components/CameraHUD';
import { QuickActions } from './components/QuickActions';
import { RemindersDrawer } from './components/RemindersDrawer';
import { RoutinesDrawer } from './components/RoutinesDrawer';
import { VisualMemoryDrawer } from './components/VisualMemoryDrawer';
import { SettingsModal } from './components/SettingsModal';
import { AccessibilityBar } from './components/AccessibilityBar';
import { AuraCore } from './components/AuraCore';
import { IntroModal } from './components/IntroModal';
import { AuthModal, UserProfileData } from './components/AuthModal';
import { EmergencyDrawer } from './components/EmergencyDrawer';
import { KnowledgeStudio } from './components/KnowledgeStudio';

export function normalizeSpeechText(text: string): string {
  if (!text) return '';
  let t = text.trim();

  // 1. Time formats: 12/7 AM -> 12:07 AM, 5.30 PM -> 5:30 PM
  t = t.replace(/\b(\d{1,2})[/.](\d{1,2})\s*(am|pm|AM|PM)\b/gi, (_, hh, mm, ap) => {
    return `${hh}:${String(mm).padStart(2, '0')} ${ap.toUpperCase()}`;
  });

  // 2. Fix common STT math phonetic typos
  t = t.replace(/\b(squre|squar|sqr)\b/gi, 'square');
  t = t.replace(/\b(squred)\b/gi, 'squared');

  // 3. Roots: "under root", "square root of", "cube root of"
  t = t.replace(/\bunder\s*root\s*(?:of\s+)?(\d+|[a-zA-Z])\b/gi, 'sqrt($1)');
  t = t.replace(/\bsquare\s*root\s*of\s+(\d+|[a-zA-Z])\b/gi, 'sqrt($1)');
  t = t.replace(/\bcube\s*root\s*of\s+(\d+|[a-zA-Z])\b/gi, 'cbrt($1)');

  // 4. Calculus: "d by dx" -> "d/dx"
  t = t.replace(/\bd\s+by\s+d\s*x\b/gi, 'd/dx');

  // 5. Powers: "x to the power of 4", "x raised to 3", "2 power 8"
  t = t.replace(/(\b\d*[a-zA-Z]\b|\b\d+\b)\s*(?:to\s+the\s+power\s+(?:of\s+)?|power\s+|raised\s+to\s+(?:the\s+power\s+of\s+)?)\s*(\d+|[a-zA-Z])\b/gi, '$1^$2');

  // 6. Squares: "x square", "3x square", "x squared" -> "x^2", "3x^2"
  t = t.replace(/(\b\d*[a-zA-Z]\b|\b\d+\b)\s+(?:square|squared)\b/gi, '$1^2');

  // 7. Cubes: "x cube", "3x cube" -> "x^3", "3x^3"
  t = t.replace(/(\b\d*[a-zA-Z]\b|\b\d+\b)\s+(?:cube|cubed)\b/gi, '$1^3');

  // 8. Spoken operators between terms: "3x^2 plus 5" -> "3x^2 + 5"
  t = t.replace(/(?<=\S)\s+plus\s+(?=\S)/gi, ' + ');
  t = t.replace(/(?<=\S)\s+minus\s+(?=\S)/gi, ' - ');
  t = t.replace(/(?<=\S)\s+(?:multiplied\s+by|into|times)\s+(?=\S)/gi, ' * ');
  t = t.replace(/(?<=\S)\s+divided\s+by\s+(?=\S)/gi, ' / ');
  t = t.replace(/(?<=\S)\s+(?:is\s+equal\s+to|equals|equal\s+to)\s+(?=\S)/gi, ' = ');

  return t.replace(/\s+/g, ' ').trim();
}

export const App: React.FC = () => {
  // Assistant States
  const [state, setState] = useState<AssistantState>('IDLE');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [isPushToTalkActive, setIsPushToTalkActive] = useState<boolean>(false);
  const [speechPreview, setSpeechPreview] = useState<string>('');
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState<boolean>(false);

  // User Profile & Intro States
  const [currentUser, setCurrentUser] = useState<UserProfileData>({
    user_id: 'guest',
    name: 'Guest Explorer',
    auth_provider: 'guest',
    role: 'Guest'
  });
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isIntroOpen, setIsIntroOpen] = useState<boolean>(() => {
    return localStorage.getItem('arhiea_intro_dismissed') !== 'true';
  });

  // Senses & Modals
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [continuousCamera, setContinuousCamera] = useState<boolean>(false);
  const [isRemindersOpen, setIsRemindersOpen] = useState<boolean>(false);
  const [isRoutinesOpen, setIsRoutinesOpen] = useState<boolean>(false);
  const [isVisualMemoryOpen, setIsVisualMemoryOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState<boolean>(false);
  const [emergencyProtocolTarget, setEmergencyProtocolTarget] = useState<string>('brake_failure');
  const [isKnowledgeStudioOpen, setIsKnowledgeStudioOpen] = useState<boolean>(false);
  const [remindersRefreshKey, setRemindersRefreshKey] = useState<number>(0);

  // Accessibility States
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [largeFont, setLargeFont] = useState<boolean>(false);
  const [dyslexicFont, setDyslexicFont] = useState<boolean>(false);
  const [voiceFirst, setVoiceFirst] = useState<boolean>(false);
  const [simplifiedMode, setSimplifiedMode] = useState<boolean>(false);

  // Web Speech Recognition for Push-to-Talk
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Web Speech API if supported
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        setSpeechPreview(normalizeSpeechText(transcript));
      };

      rec.onerror = (e: any) => {
        console.warn('Speech recognition notice:', e);
      };

      recognitionRef.current = rec;
    }

    // Fetch authenticated user profile & personal memory
    const token = localStorage.getItem('arhiea_auth_token');
    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    fetch('/api/auth/me', { headers })
      .then((res) => res.json())
      .then((data) => {
        if (data && data.user && data.user.name) {
          setCurrentUser(data.user);
        }
      })
      .catch((e) => console.debug('Profile fetch note:', e));

    // Connect WebSocket
    wsService.connect();

    const unsubscribe = wsService.subscribe((data) => {
      if (data.type === 'init') {
        setCameraActive(data.camera_active);
      } else if (data.type === 'state_change') {
        setState(data.state);
      } else if (data.type === 'agent_response') {
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        // Add User message if provided
        if (data.user_text) {
          setMessages((prev) => [
            ...prev,
            {
              id: `user-${Date.now()}`,
              role: 'user',
              content: data.user_text,
              timestamp: timeStr,
              isVoice: isPushToTalkActive
            }
          ]);
        }

        // Add Assistant message
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: 'assistant',
            content: data.response,
            tool: data.tool,
            verified: data.verified,
            action: data.action,
            url: data.url,
            booking_data: data.booking_data,
            media_data: data.media_data,
            timestamp: timeStr
          }
        ]);

        // Auto-open URL in browser window if requested
        if (data.action === 'open_url' && data.url) {
          try {
            window.open(data.url, '_blank');
          } catch (e) {
            console.debug('Auto-open URL popup note:', e);
          }
        }

        if (data.tool === 'create_reminder' || data.tool === 'delete_reminder') {
          setRemindersRefreshKey((k) => k + 1);
        }

        if (data.action === 'emergency_alert') {
          setIsEmergencyOpen(true);
        }
      } else if (data.type === 'emergency_broadcast') {
        setIsEmergencyOpen(true);
      } else if (data.type === 'reminder_alert') {
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setMessages((prev) => [
          ...prev,
          {
            id: `alert-${Date.now()}`,
            role: 'system',
            content: `🔔 Reminder: ${data.text} (${data.time})`,
            timestamp: timeStr,
            verified: true
          }
        ]);
        setRemindersRefreshKey((k) => k + 1);
      } else if (data.type === 'camera_status') {
        setCameraActive(data.active);
        setContinuousCamera(data.continuous);
      }
    });

    return () => unsubscribe();
  }, []);

  // Push-to-Talk Handlers
  const handleStartPushToTalk = () => {
    setIsPushToTalkActive(true);
    setSpeechPreview('Listening...');
    wsService.bargeIn();
    setState('LISTENING');

    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {}
    }
  };

  const handleStopPushToTalk = () => {
    setIsPushToTalkActive(false);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
    }

    if (speechPreview && speechPreview !== 'Listening...') {
      const cleanTranscript = normalizeSpeechText(speechPreview);
      wsService.sendMessage(cleanTranscript, true);
    }
    setSpeechPreview('');
  };

  // Keyboard Spacebar Hold for Push-to-Talk
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && (e.target as HTMLElement).tagName !== 'INPUT' && !isPushToTalkActive) {
        e.preventDefault();
        handleStartPushToTalk();
      } else if (e.key === 'Escape') {
        wsService.bargeIn();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space' && (e.target as HTMLElement).tagName !== 'INPUT' && isPushToTalkActive) {
        e.preventDefault();
        handleStopPushToTalk();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isPushToTalkActive, speechPreview]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    wsService.sendMessage(inputText, false);
    setInputText('');
  };

  const handleSelectQuickPrompt = (prompt: string) => {
    wsService.sendMessage(prompt, false);
  };

  const handleToggleCamera = () => {
    wsService.send({ type: 'camera_toggle', continuous: false });
  };

  return (
    <div
      className={`flex flex-col h-screen w-screen bg-black text-neutral-100 overflow-hidden ${
        highContrast ? 'high-contrast' : ''
      } ${largeFont ? 'large-font' : ''} ${dyslexicFont ? 'font-dyslexic' : ''}`}
    >
      {/* Chrome/Silver Metallic Header with ARHIA Branding */}
      <header 
        className="flex items-center justify-between px-5 py-3 border-b border-neutral-800 glass-panel shrink-0"
        style={{ background: 'linear-gradient(180deg, rgba(22,22,22,0.96) 0%, rgba(12,12,12,0.98) 100%)' }}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-700 via-red-600 to-red-800 flex items-center justify-center text-white shadow-lg shadow-red-950/70 border border-red-500/40 glow-red">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <span
              className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-black ${
                state === 'LISTENING'
                  ? 'bg-red-500 animate-ping'
                  : state === 'SPEAKING'
                  ? 'bg-red-400 animate-pulse'
                  : state === 'THINKING' || state === 'EXECUTING'
                  ? 'bg-neutral-300 animate-pulse'
                  : 'bg-emerald-500'
              }`}
            />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 
                className="text-base font-extrabold tracking-wider uppercase"
                style={{
                  background: 'linear-gradient(135deg, #e5e5e5 0%, #ffffff 30%, #a3a3a3 70%, #d4d4d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                ARHIA
              </h1>
              <span className="text-[10px] px-1.5 py-0.5 rounded font-mono font-bold bg-red-950/80 border border-red-500/50 text-red-400">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 font-medium hidden sm:block">
              Adaptive Road & Human Intelligence Emergency Assistant
            </p>
          </div>
        </div>

        {/* Telemetry Bar */}
        <div className="flex items-center gap-3">
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-[10px] font-mono">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>LATENCY &lt;1ms</span>
            </span>
            <span className="text-neutral-700">&bull;</span>
            <span className="text-red-400">YOLOv5m + LocateAnything</span>
            <span className="text-neutral-700">&bull;</span>
            <span className="text-neutral-300">SECURE VAULT</span>
          </div>

          <LiveClock />
        </div>

        {/* Action Controls & Drawers */}
        <div className="flex items-center gap-2">
          {/* User Profile / Auth Status Chip */}
          <button
            onClick={() => setIsAuthOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-700 hover:border-red-500/50 text-neutral-200 text-xs font-semibold transition shadow-sm"
            title="User Profile, Security & Personal Memory"
          >
            {currentUser.avatar_url ? (
              <img
                src={currentUser.avatar_url}
                alt={currentUser.name}
                className="w-5 h-5 rounded-full border border-red-400/50 object-cover"
              />
            ) : (
              <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-red-700 to-neutral-700 flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
                {currentUser.name ? currentUser.name.charAt(0) : 'G'}
              </div>
            )}
            <div className="text-left hidden sm:block">
              <span className="text-xs font-semibold text-neutral-200 block max-w-[180px] truncate leading-tight">
                {currentUser.name}
              </span>
              <span className="text-[9px] font-mono text-red-400 uppercase tracking-wider block leading-none">
                {currentUser.role || 'User'}
              </span>
            </div>
          </button>

          {/* Intro Replay Button */}
          <button
            onClick={() => setIsIntroOpen(true)}
            className="p-2 rounded-xl bg-neutral-900/80 border border-neutral-700 hover:border-red-500/40 text-neutral-300 transition"
            title="Replay ARHIA Intro"
          >
            <Sparkles className="w-4 h-4 text-red-400" />
          </button>

          {/* High-Visibility Emergency SOS Button */}
          <button
            onClick={() => setIsEmergencyOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-950/90 border border-red-500 hover:bg-red-900 text-red-200 text-xs font-bold transition shadow-lg red-pulse"
            title="Emergency SOS & Road Safety Center"
          >
            <ShieldAlert className="w-4 h-4 text-red-400" />
            <span className="hidden sm:inline">Emergency SOS</span>
          </button>

          {/* Neural Brain Studio Button */}
          <button
            onClick={() => setIsKnowledgeStudioOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900/80 border border-neutral-700 hover:border-neutral-500 text-neutral-300 text-xs font-semibold transition"
            title="AI Neural Brain Studio & Lifelong Learning"
          >
            <Brain className="w-4 h-4 text-neutral-300" />
            <span className="hidden lg:inline">AI Brain</span>
          </button>

          {/* Camera Button */}
          <button
            onClick={handleToggleCamera}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold tracking-wide transition shadow-sm ${
              cameraActive
                ? 'bg-red-950/90 border-red-500 text-red-300 shadow-[0_0_14px_rgba(220,38,38,0.5)]'
                : 'bg-neutral-900/80 border-neutral-700 hover:border-neutral-500 text-neutral-300'
            }`}
            title="Toggle Camera & Vision"
          >
            <Camera className="w-4 h-4" />
            <span className="hidden md:inline">{cameraActive ? 'Camera ON' : 'Camera'}</span>
          </button>

          {!simplifiedMode && (
            <>
              <button
                onClick={() => setIsVisualMemoryOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900/80 border border-neutral-700 hover:border-neutral-500 text-neutral-300 text-xs font-semibold transition"
                title="Environmental Visual Memory"
              >
                <Layers className="w-4 h-4 text-neutral-400" />
                <span className="hidden lg:inline">Visual Memory</span>
              </button>

              <button
                onClick={() => setIsRoutinesOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900/80 border border-neutral-700 hover:border-neutral-500 text-neutral-300 text-xs font-semibold transition"
                title="Learned Routines"
              >
                <Workflow className="w-4 h-4 text-neutral-400" />
                <span className="hidden lg:inline">Routines</span>
              </button>
            </>
          )}

          <button
            onClick={() => setIsRemindersOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900/80 border border-neutral-700 hover:border-red-500/40 text-neutral-300 text-xs font-semibold transition"
            title="User Reminders"
          >
            <Bell className="w-4 h-4 text-neutral-400" />
            <span className="hidden sm:inline">Reminders</span>
          </button>

          <button
            onClick={() => setIsAccessibilityOpen(!isAccessibilityOpen)}
            className={`p-2 rounded-xl border transition ${
              isAccessibilityOpen || highContrast || largeFont || dyslexicFont || voiceFirst || simplifiedMode
                ? 'bg-red-950/80 border-red-500/60 text-red-300 shadow-sm'
                : 'bg-neutral-900/80 border-neutral-700 hover:border-neutral-500 text-neutral-300'
            }`}
            title="Accessibility & Inclusion Settings"
          >
            <Sliders className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 rounded-xl bg-neutral-900/80 border border-neutral-700 hover:border-neutral-500 text-neutral-300 transition"
            title="Settings & Privacy"
          >
            <SettingsIcon className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Expandable Accessibility Tray */}
      {isAccessibilityOpen && (
        <div className="animate-fade-in border-b border-neutral-800 bg-neutral-950/95 backdrop-blur-xl shrink-0">
          <AccessibilityBar
            highContrast={highContrast}
            largeFont={largeFont}
            dyslexicFont={dyslexicFont}
            voiceFirst={voiceFirst}
            simplifiedMode={simplifiedMode}
            onToggleHighContrast={() => setHighContrast(!highContrast)}
            onToggleLargeFont={() => setLargeFont(!largeFont)}
            onToggleDyslexicFont={() => setDyslexicFont(!dyslexicFont)}
            onToggleVoiceFirst={() => setVoiceFirst(!voiceFirst)}
            onToggleSimplifiedMode={() => setSimplifiedMode(!simplifiedMode)}
          />
        </div>
      )}

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col min-h-0 relative">
        {/* Living Conversational Core ("AuraCore") */}
        <AuraCore
          state={state}
          isPushToTalkActive={isPushToTalkActive}
          isCompact={messages.length > 1}
          onCoreClick={() => {
            if (state === 'SPEAKING') {
              wsService.bargeIn();
            } else if (isPushToTalkActive) {
              handleStopPushToTalk();
            } else {
              handleStartPushToTalk();
            }
          }}
          latestAssistantUtterance={
            messages
              .slice()
              .reverse()
              .find((m) => m.role === 'assistant')?.content
          }
        />

        {/* Quick Actions Chips */}
        {!simplifiedMode && <QuickActions onSelectAction={handleSelectQuickPrompt} />}

        {/* Chat Timeline */}
        <ChatView
          messages={messages}
          state={state}
          onBargeIn={() => wsService.bargeIn()}
          onQuickReply={handleSelectQuickPrompt}
        />

        {/* Camera HUD Window */}
        <CameraHUD
          isActive={cameraActive}
          isContinuous={continuousCamera}
          onToggleCamera={handleToggleCamera}
          onClose={() => setCameraActive(false)}
        />

        {/* Drawers & Modals */}
        <RemindersDrawer
          isOpen={isRemindersOpen}
          onClose={() => setIsRemindersOpen(false)}
          onRefreshTrigger={remindersRefreshKey}
        />
        <RoutinesDrawer isOpen={isRoutinesOpen} onClose={() => setIsRoutinesOpen(false)} />
        <VisualMemoryDrawer isOpen={isVisualMemoryOpen} onClose={() => setIsVisualMemoryOpen(false)} />
        <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        <EmergencyDrawer
          isOpen={isEmergencyOpen}
          onClose={() => setIsEmergencyOpen(false)}
          initialProtocol={emergencyProtocolTarget}
        />
        <KnowledgeStudio
          isOpen={isKnowledgeStudioOpen}
          onClose={() => setIsKnowledgeStudioOpen(false)}
        />

        {/* Soft Intro Onboarding Modal */}
        <IntroModal
          isOpen={isIntroOpen}
          onEnter={() => setIsIntroOpen(false)}
          onOpenAuth={() => {
            setIsIntroOpen(false);
            setIsAuthOpen(true);
          }}
          userName={currentUser.name}
        />

        {/* User Profile & Authentication Modal */}
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          currentUser={currentUser}
          onLoginSuccess={(user) => {
            setCurrentUser(user);
          }}
          onLogout={() => {
            setCurrentUser({
              user_id: 'guest',
              name: 'Guest Explorer',
              auth_provider: 'guest',
              role: 'Guest'
            });
            fetch('/api/user/logout', { method: 'POST' }).catch(() => {});
          }}
        />

        {/* Speech Preview Strip */}
        {speechPreview && (
          <div className="mx-4 mb-2 p-2.5 rounded-xl bg-red-950/80 border border-red-500/50 text-xs text-red-300 font-mono animate-pulse flex items-center gap-2">
            <Mic className="w-4 h-4" />
            <span>{speechPreview}</span>
          </div>
        )}

        {/* Audio Waveform */}
        <AudioWaveform state={state} isPushToTalkActive={isPushToTalkActive} />

        {/* Bottom Floating Console */}
        <div className="p-3 sm:p-4 shrink-0 pointer-events-none">
          <div 
            className="max-w-4xl mx-auto flex items-center gap-2.5 p-2 rounded-3xl border border-neutral-800 shadow-2xl shadow-black backdrop-blur-2xl pointer-events-auto"
            style={{ background: 'rgba(12, 12, 12, 0.94)' }}
          >
            {/* Push-to-Talk Button */}
            <button
              onMouseDown={handleStartPushToTalk}
              onMouseUp={handleStopPushToTalk}
              onTouchStart={handleStartPushToTalk}
              onTouchEnd={handleStopPushToTalk}
              className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl font-bold text-xs tracking-wider uppercase transition-all duration-300 shadow-lg select-none shrink-0 ${
                isPushToTalkActive
                  ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-950/80 scale-95 border-2 border-white animate-pulse'
                  : 'bg-gradient-to-r from-red-700 via-red-600 to-red-800 hover:from-red-600 hover:to-red-700 text-white border border-red-500/40 shadow-red-950/60 active:scale-95'
              }`}
              title="Hold to Speak (or hold Spacebar)"
            >
              <Mic className="w-4 h-4" />
              <span className="hidden sm:inline">{isPushToTalkActive ? 'Release to Send' : 'Push to Talk'}</span>
            </button>

            {/* Chat Input Field */}
            <form onSubmit={handleSendMessage} className="flex-1 flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask ARHIA anything (e.g. 'What do you see?', 'Emergency assistance', 'Help with brake failure')..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-4 py-2.5 text-xs sm:text-sm rounded-2xl bg-neutral-900/90 border border-neutral-700/70 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/40 transition shadow-inner"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-3 rounded-2xl bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white disabled:opacity-30 disabled:hover:from-red-700 transition-all duration-200 shadow-md active:scale-95 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
          <div className="max-w-4xl mx-auto flex items-center justify-between px-6 pt-1 text-[10px] font-mono text-neutral-500">
            <span>Hold Spacebar for Voice Core</span>
            <span>Press Enter to send</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
