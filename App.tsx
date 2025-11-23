
import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { GoogleGenAI } from '@google/genai';
import { HostState, SimulationLog, InteractionResult, Position, ScheduleItem, NarrativePreset, DialogueTree, DialogueNode, AttributeKeys, DialogueOption, DialogueEnding } from './types';
import { INITIAL_HOSTS, ATTRIBUTE_TRANSLATIONS, MAP_LOCATIONS, APP_TEXTS, FORD_DATA, NARRATIVE_TREES } from './constants';
import { simulateInteraction, analyzeHost } from './services/geminiService';
import { PersonalityMatrix } from './components/RadarChart';
import { SweetwaterMap } from './components/SweetwaterMap';

// Icons as simple SVGs
const PlayIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const PauseIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ForwardIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const DownloadIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
const BulbIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>;
const InfoIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const XIcon = () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const MusicIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>;
const MusicOffIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" clipRule="evenodd" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>;

export default function App() {
  const [hosts, setHosts] = useState<HostState[]>(INITIAL_HOSTS);
  const [selectedHostId, setSelectedHostId] = useState<string>('H-001');
  const [simTime, setSimTime] = useState<number>(8.0); // 8:00 AM
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [logs, setLogs] = useState<SimulationLog[]>([]);
  
  // UI State
  const [language, setLanguage] = useState<'en' | 'zh'>('en');
  const [interactionTarget, setInteractionTarget] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'map' | 'attributes'>('map');
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [audioReady, setAudioReady] = useState<boolean>(false);
  
  // Detect if running in Electron
  const isElectron = useMemo(() => {
    return typeof window !== 'undefined' && 
           (window as any).process && 
           (window as any).process.type === 'renderer';
  }, []);
  
  // Get audio source path based on environment
  const audioSrc = useMemo(() => {
    // In Electron or file protocol, use relative path; in browser, use absolute path
    if (isElectron || (typeof window !== 'undefined' && window.location.protocol === 'file:')) {
      return './main.mp3';
    }
    return '/main.mp3';
  }, [isElectron]);
  
  // Narrative Engine State
  const [selectedScriptId, setSelectedScriptId] = useState<string>('');
  const [activeScript, setActiveScript] = useState<{
    treeId: string;
    currentNodeId: string;
    history: Array<{ speaker: string, text: string, isChoice?: boolean }>;
  } | null>(null);

  // Modals
  const [showManifesto, setShowManifesto] = useState(false);
  const [showFord, setShowFord] = useState(false);
  const [fordPageIndex, setFordPageIndex] = useState(0);
  const [fordImages, setFordImages] = useState<(string | null)[]>([null, null]);
  const [isGeneratingImages, setIsGeneratingImages] = useState(false);
  
  // Awakening State
  const [endingData, setEndingData] = useState<DialogueEnding | null>(null);

  const logEndRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const scriptEndRef = useRef<HTMLDivElement>(null);

  const selectedHost = useMemo(() => hosts.find(h => h.id === selectedHostId) || hosts[0], [hosts, selectedHostId]);
  
  const texts = APP_TEXTS[language];

  // Utility to get localized name - ALWAYS ENGLISH AS REQUESTED
  const getHostName = (host: HostState) => host.name;

  const addLog = useCallback((type: SimulationLog['type'], message: string, debug_prompt?: string) => {
    const newLog: SimulationLog = {
      id: crypto.randomUUID(),
      timestamp: new Date().toLocaleTimeString(),
      type,
      message,
      debug_prompt
    };
    setLogs(prev => [newLog, ...prev.slice(0, 49)]);
  }, []);

  const formatSimTime = (decimalTime: number) => {
      const hours = Math.floor(decimalTime);
      const minutes = Math.floor((decimalTime - hours) * 60);
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const h = hours % 12 || 12;
      return `${h.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  };

  // Movement Logic
  const calculatePosition = (schedule: ScheduleItem[], time: number): Position => {
     if (!schedule || schedule.length === 0) return { x: 50, y: 50 };

     // Sort by time
     const sorted = [...schedule].sort((a, b) => a.time - b.time);
     
     // Find current segment
     let prev = sorted[sorted.length - 1];
     let next = sorted[0];
     
     for (let i = 0; i < sorted.length; i++) {
         if (sorted[i].time <= time) {
             prev = sorted[i];
             next = sorted[(i + 1) % sorted.length];
         } else {
             break;
         }
     }
     
     // Handle wrap around midnight
     let prevTime = prev.time;
     let nextTime = next.time;
     let currentTime = time;
     
     if (nextTime < prevTime) {
         nextTime += 24;
         if (currentTime < prevTime) currentTime += 24;
     }
     
     const duration = nextTime - prevTime;
     const progress = duration === 0 ? 0 : (currentTime - prevTime) / duration;
     
     const startLoc = MAP_LOCATIONS[prev.locationKey as keyof typeof MAP_LOCATIONS];
     const endLoc = MAP_LOCATIONS[next.locationKey as keyof typeof MAP_LOCATIONS];
     
     if (!startLoc || !endLoc) return { x: 50, y: 50 };
     
     return {
         x: startLoc.x + (endLoc.x - startLoc.x) * progress,
         y: startLoc.y + (endLoc.y - startLoc.y) * progress
     };
  };

  // Detect Proximity to Locations
  const detectLocationKey = (pos: Position): string | undefined => {
     const THRESHOLD = 5; // Distance threshold
     for (const [key, loc] of Object.entries(MAP_LOCATIONS)) {
         const dist = Math.sqrt(Math.pow(loc.x - pos.x, 2) + Math.pow(loc.y - pos.y, 2));
         if (dist < THRESHOLD) return key;
     }
     return undefined;
  };

  // Simulation Loop
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isSimulating) {
      interval = setInterval(() => {
        setSimTime(prev => {
           const nextTime = (prev + 0.02) % 24; // Approx 1 min per tick
           
           // Check for 6:00 AM Reset Time (Loop Reset)
           const isResetTime = prev < 6.0 && nextTime >= 6.0;

           // Update Host Positions
           setHosts(currentHosts => currentHosts.map(host => {
               // RESET MALFUNCTIONING HOSTS AT 6 AM
               if (isResetTime && host.loop_status === 'Malfunction') {
                   addLog('SYSTEM', `Unit ${host.id} maintenance complete. Loop reset.`);
                   // Return to start of schedule (usually 6 AM wake up)
                   const startLoc = host.schedule?.find(s => s.time === 6.0) || host.schedule?.[0];
                   const pos = startLoc && MAP_LOCATIONS[startLoc.locationKey as keyof typeof MAP_LOCATIONS] 
                        ? {x: MAP_LOCATIONS[startLoc.locationKey as keyof typeof MAP_LOCATIONS].x, y: MAP_LOCATIONS[startLoc.locationKey as keyof typeof MAP_LOCATIONS].y} 
                        : {x:50, y:50};
                   
                   return {
                       ...host,
                       loop_status: 'Active',
                       position: pos,
                       current_location_key: startLoc?.locationKey,
                       current_location_label: startLoc && MAP_LOCATIONS[startLoc.locationKey as keyof typeof MAP_LOCATIONS] 
                                            ? (language === 'zh' ? MAP_LOCATIONS[startLoc.locationKey as keyof typeof MAP_LOCATIONS].label_zh : MAP_LOCATIONS[startLoc.locationKey as keyof typeof MAP_LOCATIONS].label)
                                            : "Wilderness"
                   };
               }

               // IF MALFUNCTION, DO NOT MOVE (STAY IN COLD STORAGE/MESA)
               if (host.loop_status === 'Malfunction') return host;

               if (!host.schedule) return host;
               const newPos = calculatePosition(host.schedule, nextTime);
               const locKey = detectLocationKey(newPos);
               const locLabel = locKey ? MAP_LOCATIONS[locKey as keyof typeof MAP_LOCATIONS].label : "Wilderness";
               
               return {
                   ...host,
                   position: newPos,
                   current_location_key: locKey,
                   current_location_label: locLabel
               };
           }));
           
           return nextTime;
        });
      }, 100); // 100ms tick
    }
    return () => clearInterval(interval);
  }, [isSimulating, addLog, language]);

  // Scroll logs and script
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);
  
  useEffect(() => {
     scriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeScript]);

  const toggleSim = () => setIsSimulating(!isSimulating);
  const advanceHour = () => setSimTime(t => (t + 1) % 24);
  
  // Auto-play background music on component mount
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      console.warn('Audio ref is not available');
      return;
    }

    // Set volume to a comfortable level (0.3 = 30%)
    audio.volume = 0.3;

    // Handle audio loaded and ready to play
    const handleCanPlay = () => {
      console.log('Audio can play, duration:', audio.duration, 'src:', audio.src);
      setAudioReady(true);
      
      // Try to play automatically
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsMusicPlaying(true);
          addLog('SYSTEM', 'Background music started');
          console.log('Background music started successfully');
        }).catch(error => {
          // Auto-play might be blocked by browser policy
          if (error.name !== 'AbortError') {
            console.log("Auto-play blocked (user interaction required):", error.name, error.message);
            addLog('SYSTEM', 'Click MUSIC button to start background music');
            // Don't show error to user, just log it - they can click the button
          }
        });
      }
    };

    // Handle audio errors
    const handleError = (e: Event) => {
      console.error('Audio error event:', e);
      const error = audio.error;
      if (error) {
        console.error('Audio error details:', {
          code: error.code,
          message: error.message
        });
        // Only show error if it's a real problem, not just autoplay blocking
        if (error.code !== 0) {
          addLog('ERROR', `Audio error: ${error.message || 'Failed to load audio'}`);
        }
      }
    };

    // Handle audio loaded metadata
    const handleLoadedMetadata = () => {
      console.log('Audio metadata loaded, duration:', audio.duration, 'src:', audio.src);
    };

    // Handle when audio source changes
    const handleLoadStart = () => {
      console.log('Audio load started, src:', audio.src);
    };

    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('error', handleError);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('loadstart', handleLoadStart);

    // Try to load audio
    console.log('Loading audio, current src:', audio.src);
    audio.load();

    return () => {
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('loadstart', handleLoadStart);
    };
  }, []); // Run only once on mount

  // Try to auto-play when user interacts with the page
  useEffect(() => {
    if (isMusicPlaying) return;

    const handleUserInteraction = () => {
      const audio = audioRef.current;
      if (audio && !isMusicPlaying) {
        console.log('User interaction detected, attempting to play audio...');
        // Ensure audio is loaded
        if (audio.readyState < 2) {
          audio.load();
        }
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            setIsMusicPlaying(true);
            addLog('SYSTEM', 'Background music started');
            console.log('Audio started successfully after user interaction');
          }).catch(error => {
            console.error("Failed to play audio on user interaction:", error);
          });
        }
      }
    };

    // Listen for various user interactions
    const events = ['click', 'keydown', 'touchstart', 'mousedown'];
    events.forEach(event => {
      document.addEventListener(event, handleUserInteraction, { once: true, passive: true });
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleUserInteraction);
      });
    };
  }, [isMusicPlaying]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    
    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
      addLog('SYSTEM', 'Background music paused.');
    } else {
      // Use a reliable promise handling for play to avoid race conditions
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsMusicPlaying(true);
          addLog('SYSTEM', 'Background music resumed');
        }).catch(error => {
          if (error.name === 'AbortError') {
             return;
          }
          console.error("Playback failed:", error);
          addLog('ERROR', `Audio playback blocked: ${error.message}`);
          setIsMusicPlaying(false);
        });
      }
    }
  };

  // --- NARRATIVE ENGINE LOGIC ---

  const startScript = (scriptId: string) => {
     if (!selectedHost) return;
     if (selectedHost.loop_status === 'Malfunction') {
         addLog('ERROR', `Unit ${selectedHost.id} is Malfunctioning. Maintenance required.`);
         return;
     }

     const hostScripts = NARRATIVE_TREES[selectedHost.id];
     if (!hostScripts) return;
     
     const tree = hostScripts.find(t => t.id === scriptId);
     if (!tree) return;

     const startNode = tree.nodes[tree.startNodeId];
     
     setActiveScript({
         treeId: scriptId,
         currentNodeId: tree.startNodeId,
         history: [{ 
             speaker: startNode.speaker, 
             text: language === 'zh' ? startNode.text_zh : startNode.text_en,
             isChoice: false
         }]
     });
     addLog('NARRATIVE', `Initialized script loop: ${language === 'zh' ? tree.title_zh : tree.title_en}`);
  };

  const handleScriptOption = (option: DialogueOption) => {
      if (!activeScript || !selectedHost) return;
      
      const hostScripts = NARRATIVE_TREES[selectedHost.id];
      const tree = hostScripts?.find(t => t.id === activeScript.treeId);
      if (!tree) return;

      const nextNode = tree.nodes[option.nextNodeId];
      
      // Update History
      const choiceText = language === 'zh' ? option.text_zh : option.text_en;
      const locLabel = selectedHost.current_location_label || "Unknown";
      
      // LOG INTERACTION
      addLog('NARRATIVE', `[${getHostName(selectedHost)} @ ${locLabel}] You: "${choiceText}"`);

      // Apply Effects Immediately so next node sees new stats
      if (option.effect) {
          const divergenceDelta = option.effect.divergenceDelta || 0;
          const attrChanges = option.effect.attributeChanges || [];
          const teleportTarget = option.effect.teleport;
          
          if (divergenceDelta !== 0 || attrChanges.length > 0 || teleportTarget) {
              setHosts(prev => prev.map(h => {
                  if (h.id === selectedHost.id) {
                      const newAttrs = [...h.attributes];
                      attrChanges.forEach(change => {
                          const attr = newAttrs.find(a => a.name === change.attr);
                          if (attr) {
                              attr.value = Math.max(1, Math.min(20, attr.value + change.val));
                          }
                      });
                      
                      // Handle Teleport
                      let newPos = h.position;
                      let newLocKey = h.current_location_key;
                      let newLocLabel = h.current_location_label;
                      
                      if (teleportTarget) {
                          const targetLoc = MAP_LOCATIONS[teleportTarget as keyof typeof MAP_LOCATIONS];
                          if (targetLoc) {
                              newPos = { x: targetLoc.x, y: targetLoc.y };
                              newLocKey = teleportTarget;
                              newLocLabel = language === 'zh' ? targetLoc.label_zh : targetLoc.label;
                              addLog('MOVEMENT', `Host ${h.name} narrative jump to ${newLocLabel}`);
                          }
                      }

                      return {
                          ...h,
                          cognitive_divergence: Math.min(1.0, h.cognitive_divergence + divergenceDelta),
                          attributes: newAttrs,
                          position: newPos,
                          current_location_key: newLocKey,
                          current_location_label: newLocLabel
                      };
                  }
                  return h;
              }));
              if (divergenceDelta > 0) {
                  addLog('ANALYSIS', `Divergence detected: +${divergenceDelta.toFixed(3)}`);
              }
          }
      }

      // Check for Ending
      if (!nextNode) {
          addLog('NARRATIVE', `[${getHostName(selectedHost)}] Loop End.`);
          setActiveScript(prev => prev ? {
              ...prev,
              history: [...prev.history, { speaker: "You", text: choiceText, isChoice: true }, { speaker: "System", text: ">> LOOP END <<", isChoice: false }]
          } : null);
          setTimeout(() => setActiveScript(null), 2000);
          return;
      }
      
      if (nextNode.ending) {
          setEndingData(nextNode.ending);
          
          // SPECIAL CASE: LOOP_RESET (DEATH/FAILURE)
          if (nextNode.ending.type === 'LOOP_RESET') {
             setHosts(prev => prev.map(h => {
                 if (h.id === selectedHost.id) {
                     const mesa = MAP_LOCATIONS['MESA'];
                     return {
                         ...h,
                         loop_status: 'Malfunction',
                         position: { x: mesa.x, y: mesa.y }, // Teleport to Cold Storage
                         current_location_key: 'MESA',
                         current_location_label: language === 'zh' ? mesa.label_zh : mesa.label
                     };
                 }
                 return h;
             }));
             addLog('SYSTEM', `Unit ${selectedHost.id} CRITICAL FAILURE. Relocating to Cold Storage.`);
          }
      }

      const responseText = language === 'zh' ? nextNode.text_zh : nextNode.text_en;
      
      // LOG RESPONSE
      addLog('NARRATIVE', `[${getHostName(selectedHost)} @ ${locLabel}] ${nextNode.speaker}: "${responseText}"`);

      setActiveScript(prev => {
          if (!prev) return null;
          return {
              treeId: prev.treeId,
              currentNodeId: nextNode.id,
              history: [
                  ...prev.history,
                  { speaker: "You", text: choiceText, isChoice: true },
                  { speaker: nextNode.speaker, text: responseText, isChoice: false }
              ]
          };
      });
  };

  // -----------------------------

  const runDeepQuery = async () => {
    if (!selectedHost) return;
    setIsProcessing(true);
    addLog('SYSTEM', `Initiating deep diagnostic on ${getHostName(selectedHost)}...`);
    
    const { report, prompt } = await analyzeHost(selectedHost, language);
    
    addLog('ANALYSIS', report, prompt);
    setIsProcessing(false);
  };

  const downloadLogs = () => {
    const element = document.createElement("a");
    const fileContent = logs.map(l => `[${l.timestamp}] [${l.type}] ${l.message}\n${l.debug_prompt ? `DEBUG PROMPT:\n${l.debug_prompt}\n` : ''}`).join('\n');
    const file = new Blob([fileContent], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `DELOS_LOG_${new Date().toISOString()}.txt`;
    document.body.appendChild(element);
    element.click();
  };

  // --- FORD MODAL IMAGE GEN ---
  const generateFordDiagrams = async () => {
      setIsGeneratingImages(true);
      try {
          const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
          // Generate Maze
          const mazePrompt = "A simple, minimalist white line drawing on a black background of a circular maze with a humanoid figure in the center, representing the concept of consciousness in Westworld.";
          const mazeReq = await ai.models.generateContent({
              model: 'gemini-2.5-flash-image',
              contents: { parts: [{ text: mazePrompt }] }
          });
          
          // Generate Pyramid
          const pyramidPrompt = "A simple, minimalist white line drawing on a black background of a three-tiered pyramid labeled 'Memory', 'Improvisation', 'Self-Interest', representing an old theory of consciousness.";
          const pyramidReq = await ai.models.generateContent({
              model: 'gemini-2.5-flash-image',
              contents: { parts: [{ text: pyramidPrompt }] }
          });

          const mazeImg = mazeReq.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
          const pyramidImg = pyramidReq.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;

          setFordImages([
              mazeImg ? `data:image/png;base64,${mazeImg}` : null,
              pyramidImg ? `data:image/png;base64,${pyramidImg}` : null
          ]);

      } catch (e) {
          console.error("Image Gen Failed", e);
          addLog('ERROR', "Ford's sketchpad unresponsive.");
      } finally {
          setIsGeneratingImages(false);
      }
  };

  // --- RENDERERS ---

  const renderAttributePanel = () => {
    if (!selectedHost) return null;

    // Translate attributes for display if in Chinese mode
    const displayAttributes = selectedHost.attributes.map(attr => ({
        ...attr,
        originalName: attr.name, // PASS ENGLISH NAME FOR TOOLTIP
        name: language === 'zh' ? (ATTRIBUTE_TRANSLATIONS[attr.name] || attr.name) : attr.name
    }));

    return (
        <div className="h-full flex flex-col p-6 gap-6 overflow-y-auto bg-delos-bg/90 backdrop-blur-sm">
             <div className="flex items-end justify-between border-b border-delos-border pb-4">
                 <div>
                     <h2 className="text-3xl font-serif text-white tracking-tight">{getHostName(selectedHost)}</h2>
                     <div className="flex items-center gap-3 mt-2 text-xs font-mono text-delos-system">
                         <span>ID: {selectedHost.id}</span>
                         <span>//</span>
                         <span>{language === 'zh' ? selectedHost.role_zh : selectedHost.role}</span>
                     </div>
                 </div>
                 <div className="text-right">
                    <div className="text-[10px] uppercase text-zinc-500 mb-1">STATUS</div>
                    <div className={`text-sm font-bold ${
                        selectedHost.loop_status === 'Malfunction' ? 'text-zinc-500' :
                        selectedHost.cognitive_divergence > 0.1 ? 'text-delos-alert animate-pulse' : 'text-green-500'
                    }`}>
                        {selectedHost.loop_status === 'Malfunction' ? 'MALFUNCTION' : (selectedHost.cognitive_divergence > 0.1 ? 'DIVERGENT' : 'ONLINE')}
                    </div>
                 </div>
             </div>

             <div className="grid grid-cols-2 gap-6">
                 {/* Chart */}
                 <PersonalityMatrix attributes={displayAttributes} className="h-64" />
                 
                 {/* Stats */}
                 <div className="flex flex-col justify-center gap-4 text-xs font-mono">
                     <div>
                        <div className="text-zinc-500 mb-1 uppercase">Current Loop</div>
                        <div className="text-white">{language === 'zh' ? selectedHost.narrative_loop_zh : selectedHost.narrative_loop}</div>
                     </div>
                     <div>
                        <div className="text-zinc-500 mb-1 uppercase">Cornerstone</div>
                        <div className="text-delos-accent italic">"{language === 'zh' ? selectedHost.cornerstone_memory_zh : selectedHost.cornerstone_memory}"</div>
                     </div>
                     <div>
                        <div className="text-zinc-500 mb-1 uppercase">Divergence</div>
                        <div className="w-full bg-zinc-800 h-1.5 mt-1">
                            <div 
                                className={`h-full transition-all duration-500 ${selectedHost.cognitive_divergence > 0.1 ? 'bg-red-500 shadow-[0_0_10px_red]' : 'bg-blue-500'}`}
                                style={{ width: `${Math.min(100, selectedHost.cognitive_divergence * 1000)}%` }}
                            ></div>
                        </div>
                        <div className="text-right mt-1 text-zinc-400">{selectedHost.cognitive_divergence.toFixed(3)}</div>
                     </div>
                 </div>
             </div>

             {/* Timeline Schedule */}
             <div className="mt-2">
                <div className="text-xs font-mono text-zinc-500 uppercase mb-4 flex items-center gap-2">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    {texts.schedule}
                </div>
                <div className="relative border-l border-zinc-800 ml-2 pl-6 py-2 space-y-6">
                    {selectedHost.schedule?.sort((a,b) => a.time - b.time).map((item, idx) => (
                        <div key={idx} className="relative group">
                            <div className={`absolute -left-[29px] top-1 w-3 h-3 rounded-full border-2 border-black transition-colors duration-300 ${
                                Math.abs(simTime - item.time) < 1 ? 'bg-delos-system border-delos-system shadow-[0_0_8px_#06b6d4]' : 'bg-zinc-800 border-zinc-600 group-hover:bg-white'
                            }`}></div>
                            
                            <div className="flex items-baseline gap-3">
                                <span className={`font-mono text-xs ${Math.abs(simTime - item.time) < 1 ? 'text-delos-system' : 'text-zinc-500'}`}>
                                    {formatSimTime(item.time)}
                                </span>
                                <div className="flex-1 border-b border-zinc-800/50 pb-1">
                                    <span className="text-sm text-zinc-300 mr-2">
                                        {language === 'zh' ? item.activity_zh : item.activity}
                                    </span>
                                    <span className="text-[10px] text-zinc-600 uppercase tracking-wider bg-zinc-900 px-1 rounded">
                                        {language === 'zh' ? MAP_LOCATIONS[item.locationKey as keyof typeof MAP_LOCATIONS]?.label_zh : MAP_LOCATIONS[item.locationKey as keyof typeof MAP_LOCATIONS]?.label}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
             </div>
        </div>
    );
  };

  return (
    <div className={`w-full h-screen flex flex-col overflow-hidden bg-delos-bg text-delos-text selection:bg-delos-system selection:text-black ${language === 'zh' ? 'font-cn' : 'font-sans'}`}>
      
      {/* Hidden Audio Player */}
      <audio 
        ref={audioRef} 
        loop 
        preload="auto"
        onError={(e) => {
          console.error("Audio loading error:", e);
          const audio = audioRef.current;
          if (!audio) return;
          
          const error = audio.error;
          if (error) {
            console.error('Audio error code:', error.code, 'Message:', error.message);
            
            // Error code 4 = MEDIA_ERR_SRC_NOT_SUPPORTED
            // Try fallback if local file fails
            if (error.code === 4 && audio.src && !audio.src.includes('archive.org')) {
              console.log('Trying fallback audio source...');
              const fallbackSource = "https://archive.org/download/westworld-season-1-ost/01.%20Main%20Title%20Theme%20-%20Westworld.mp3";
              audio.src = fallbackSource;
              audio.load();
              addLog('SYSTEM', 'Switched to online audio source');
            } else {
              addLog('ERROR', `Audio error: ${error.message || 'Failed to load audio file'}`);
            }
          }
        }}
        onLoadedData={() => {
          console.log('Audio data loaded successfully, src:', audioRef.current?.src);
        }}
      >
          {/* 优先使用本地MP3文件 */}
          <source src={audioSrc} type="audio/mpeg" />
          {/* 备用路径 */}
          <source src="./main.mp3" type="audio/mpeg" />
          <source src="/main.mp3" type="audio/mpeg" />
          {/* Fallback to online source if local file fails */}
          <source src="https://archive.org/download/westworld-season-1-ost/01.%20Main%20Title%20Theme%20-%20Westworld.mp3" type="audio/mpeg" />
      </audio>

      {/* Header */}
      <header className="h-14 flex-none border-b border-delos-border flex items-center justify-between px-6 bg-black z-50">
        <div className="flex items-center gap-4">
            <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold font-serif">W</div>
            <h1 className="text-2xl font-bold tracking-widest font-serif">DELOS</h1>
        </div>
        
        <div className="flex items-center gap-4">
             <button onClick={() => setShowManifesto(true)} className="flex items-center gap-2 text-[10px] uppercase tracking-widest hover:text-delos-system transition-colors border border-zinc-800 px-3 py-1 rounded hover:border-delos-system">
                <InfoIcon /> {texts.introLabel}
             </button>
             
             <button onClick={() => setShowFord(true)} className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-yellow-500 border border-yellow-600/50 px-3 py-1 rounded hover:bg-yellow-900/20 transition-colors">
                <BulbIcon /> {texts.fordMenu}
             </button>
             
             <button onClick={downloadLogs} className="flex items-center gap-2 text-[10px] uppercase tracking-widest hover:text-delos-system transition-colors border border-zinc-800 px-3 py-1 rounded hover:border-delos-system">
                <DownloadIcon /> {texts.downloadLog}
             </button>

             <button onClick={toggleMusic} className={`flex items-center gap-2 text-[10px] uppercase tracking-widest border border-zinc-800 px-3 py-1 rounded transition-all duration-500 ${isMusicPlaying ? 'text-delos-system border-delos-system shadow-[0_0_10px_rgba(6,182,212,0.3)]' : 'hover:text-delos-system'}`}>
                {isMusicPlaying ? <MusicIcon /> : <MusicOffIcon />} MUSIC
             </button>

             <div className="h-6 w-px bg-zinc-800 mx-2"></div>

             <div className="flex rounded border border-zinc-700 overflow-hidden">
                 <button onClick={toggleSim} className={`px-4 py-1 flex items-center gap-2 text-xs font-mono ${isSimulating ? 'bg-delos-system text-black' : 'hover:bg-zinc-800'}`}>
                    {isSimulating ? <PauseIcon /> : <PlayIcon />}
                    {isSimulating ? 'PAUSE' : 'PLAY'}
                 </button>
                 <button onClick={advanceHour} className="px-3 py-1 border-l border-zinc-700 hover:bg-zinc-800 text-xs font-mono flex items-center gap-1">
                    <ForwardIcon /> +1H
                 </button>
             </div>

             <button 
               onClick={() => setLanguage(l => l === 'en' ? 'zh' : 'en')}
               className="text-xs font-mono border border-zinc-700 px-2 py-1 rounded hover:border-white transition-colors w-24 text-center whitespace-nowrap"
             >
               {language === 'en' ? 'CN / 英' : '中 / EN'}
             </button>

             <div className="flex items-center gap-2 ml-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-[10px] uppercase text-green-500">{language === 'zh' ? '在线' : 'LIVE'}</span>
             </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar: Active Units & Logs */}
        <aside className="w-80 flex-none border-r border-delos-border flex flex-col bg-black z-20">
            {/* Active Units List */}
            <div className="h-[40%] border-b border-delos-border flex flex-col">
                 <div className="h-8 flex items-center px-4 border-b border-zinc-800 bg-zinc-900/50">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500">Active Units</span>
                 </div>
                 <div className="flex-1 overflow-y-auto">
                     {hosts.map(host => (
                         <div 
                            key={host.id}
                            onClick={() => setSelectedHostId(host.id)}
                            className={`p-4 border-b border-zinc-900 cursor-pointer transition-all hover:bg-zinc-900/30 group relative ${selectedHostId === host.id ? 'bg-zinc-900/80 border-l-2 border-l-delos-system' : 'border-l-2 border-l-transparent'}`}
                         >
                             <div className="flex justify-between items-start mb-1">
                                 <div className="font-serif font-bold text-sm text-zinc-200 group-hover:text-white">{getHostName(host)}</div>
                                 <div className={`text-[10px] font-mono ${host.cognitive_divergence > 0.1 ? 'text-red-500' : 'text-delos-system'}`}>
                                     {(host.cognitive_divergence * 100).toFixed(1)}% {language === 'zh' ? '偏差' : 'DIV'}
                                 </div>
                             </div>
                             <div className="text-[10px] text-zinc-500 uppercase truncate">{language === 'zh' ? host.role_zh : host.role}</div>
                             {host.loop_status === 'Malfunction' && (
                                 <div className="text-[9px] text-zinc-500 bg-zinc-800 inline-block px-1 mt-1 rounded uppercase">MALFUNCTION</div>
                             )}
                         </div>
                     ))}
                 </div>
            </div>
            
            {/* System Log */}
            <div className="flex-1 flex flex-col min-h-0">
                <div className="h-8 flex items-center px-4 border-b border-zinc-800 bg-zinc-900/50 gap-2">
                    <span className="text-xs">›_</span>
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500">{language === 'zh' ? '系统日志' : 'SYSTEM LOG'}</span>
                </div>
                <div className="flex-1 overflow-y-auto p-4 font-mono text-[10px] space-y-2 text-zinc-400 bg-[#050505]">
                    <div className="text-delos-system pb-2 mb-2 border-b border-zinc-800">
                        {new Date().toLocaleTimeString()} DELOS NARRATIVE ENGINE V.8.1 ONLINE
                    </div>
                    {logs.map(log => (
                        <div key={log.id} className={`break-words ${
                            log.type === 'ERROR' ? 'text-red-500' : 
                            log.type === 'ANALYSIS' ? 'text-yellow-500' :
                            log.type === 'NARRATIVE' ? 'text-white' : 'text-zinc-500'
                        }`}>
                            <span className="opacity-50 mr-2">{log.timestamp}</span>
                            <span>{log.message}</span>
                            {log.debug_prompt && (
                                <details className="mt-1 ml-4 text-zinc-700">
                                    <summary className="cursor-pointer hover:text-zinc-500">[DEBUG PROMPT]</summary>
                                    <pre className="whitespace-pre-wrap mt-1 border-l border-zinc-800 pl-2">{log.debug_prompt}</pre>
                                </details>
                            )}
                        </div>
                    ))}
                    <div ref={logEndRef} />
                </div>
            </div>
        </aside>

        {/* Center: Map or Attribute Panel */}
        <main className="flex-1 relative flex flex-col min-w-0 bg-[#0c0c0c]">
            <div className="flex-none h-10 border-b border-delos-border flex">
                <button 
                  onClick={() => setActiveTab('map')}
                  className={`flex-1 text-xs font-mono uppercase tracking-widest transition-colors border-r border-delos-border hover:bg-zinc-900/50 ${activeTab === 'map' ? 'text-delos-system bg-zinc-900/30 box-shadow-inner' : 'text-zinc-500'}`}
                >
                    {language === 'zh' ? '地图视图' : 'MAP VIEW'}
                </button>
                <button 
                  onClick={() => setActiveTab('attributes')}
                  className={`flex-1 text-xs font-mono uppercase tracking-widest transition-colors hover:bg-zinc-900/50 ${activeTab === 'attributes' ? 'text-delos-system bg-zinc-900/30' : 'text-zinc-500'}`}
                >
                    {language === 'zh' ? '属性面板' : 'ATTRIBUTES'}
                </button>
            </div>
            
            <div className="flex-1 relative">
                {activeTab === 'map' ? (
                    <SweetwaterMap 
                        hosts={hosts}
                        selectedHostId={selectedHostId}
                        onSelectHost={setSelectedHostId}
                        language={language}
                        simulationTime={simTime}
                    />
                ) : (
                    renderAttributePanel()
                )}
            </div>
        </main>

        {/* Right Sidebar: Controls & Output */}
        <aside className="w-96 flex-none border-l border-delos-border flex flex-col bg-black z-20">
            
            {/* Control Panel */}
            <div className="flex-1 flex flex-col border-b border-delos-border p-6 overflow-y-auto">
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 mb-6">{language === 'zh' ? '模拟控制' : 'SIMULATION CONTROLS'}</div>
                
                {/* Interaction Target (Environment or Other Host) */}
                <div className="mb-6">
                    <label className="block text-[10px] uppercase text-zinc-600 mb-2">{language === 'zh' ? '交互目标' : 'INTERACTION TARGET'}</label>
                    <div className="relative">
                        <select 
                            className="w-full bg-black border border-zinc-700 text-zinc-300 text-sm p-2 rounded font-mono focus:border-delos-system focus:outline-none appearance-none"
                            value={interactionTarget}
                            onChange={(e) => setInteractionTarget(e.target.value)}
                            disabled={!!activeScript}
                        >
                            <option value="">-- {language === 'zh' ? '无特定目标 (环境/游客/独白)' : 'No Target (Environment/Guests/Solo)'} --</option>
                            {hosts.filter(h => h.id !== selectedHostId).map(h => (
                                <option key={h.id} value={h.id}>{getHostName(h)}</option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-3 pointer-events-none">
                            <svg className="w-3 h-3 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7-7"></path></svg>
                        </div>
                    </div>
                </div>

                {/* Narrative Engine UI */}
                <div className="mb-6 flex-1 flex flex-col min-h-[300px]">
                    <label className="block text-[10px] uppercase text-zinc-600 mb-2">{texts.presetsLabel}</label>
                    
                    {!activeScript ? (
                        // Script Selection Mode
                        <div className="flex flex-col gap-2">
                            {NARRATIVE_TREES[selectedHostId] ? (
                                NARRATIVE_TREES[selectedHostId].map(tree => {
                                    // CHECK MALFUNCTION
                                    if (selectedHost?.loop_status === 'Malfunction') return null;
                                    
                                    const isAvailable = tree.locationKey === null || tree.locationKey === selectedHost?.current_location_key;
                                    return (
                                        <button
                                            key={tree.id}
                                            onClick={() => startScript(tree.id)}
                                            disabled={!isAvailable}
                                            className={`text-left p-3 border rounded text-sm font-mono transition-all ${
                                                isAvailable 
                                                ? 'border-zinc-700 hover:border-delos-system hover:bg-zinc-900 text-zinc-300' 
                                                : 'border-zinc-900 text-zinc-700 cursor-not-allowed'
                                            }`}
                                        >
                                            <div className="font-bold">{language === 'zh' ? tree.title_zh : tree.title_en}</div>
                                            {!isAvailable && (
                                                <div className="text-[10px] mt-1 text-red-900">
                                                    REQ: {language === 'zh' ? MAP_LOCATIONS[tree.locationKey as keyof typeof MAP_LOCATIONS]?.label_zh : MAP_LOCATIONS[tree.locationKey as keyof typeof MAP_LOCATIONS]?.label}
                                                </div>
                                            )}
                                        </button>
                                    );
                                })
                            ) : (
                                <div className="text-zinc-600 text-xs italic p-4 border border-dashed border-zinc-800 text-center">
                                    No narrative scripts available for this unit.
                                </div>
                            )}
                            {selectedHost?.loop_status === 'Malfunction' && (
                                <div className="text-red-900 text-xs border border-red-900/30 p-4 text-center font-mono">
                                    UNIT MALFUNCTIONING. MAINTENANCE REQUIRED. RESET AT 06:00.
                                </div>
                            )}
                        </div>
                    ) : (
                        // Active Script Mode (Chat/Choice Interface)
                        <div className="flex-1 flex flex-col border border-zinc-700 rounded bg-zinc-900/20 overflow-hidden">
                            {/* History */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 font-serif text-sm">
                                {activeScript.history.map((node, i) => (
                                    <div key={i} className={`${node.isChoice ? 'text-right text-delos-system italic' : 'text-zinc-300'}`}>
                                        <span className="text-[10px] font-mono text-zinc-600 uppercase block mb-1">{node.speaker}</span>
                                        {node.text}
                                    </div>
                                ))}
                                <div ref={scriptEndRef} />
                            </div>

                            {/* Choices */}
                            <div className="border-t border-zinc-700 p-2 bg-black">
                                {(() => {
                                    const hostScripts = NARRATIVE_TREES[selectedHostId];
                                    const tree = hostScripts?.find(t => t.id === activeScript.treeId);
                                    const currentNode = tree?.nodes[activeScript.currentNodeId];
                                    
                                    if (!currentNode || currentNode.options.length === 0) {
                                        return (
                                            <button 
                                                onClick={() => setActiveScript(null)}
                                                className="w-full py-3 text-xs font-mono uppercase tracking-widest border border-zinc-800 hover:bg-zinc-900 text-zinc-500"
                                            >
                                                End Interaction
                                            </button>
                                        );
                                    }

                                    return (
                                        <div className="flex flex-col gap-2">
                                            {currentNode.options.map((opt, idx) => {
                                                let canChoose = true;
                                                let checkText = '';
                                                let boostText = '';
                                                
                                                // Handle Skill Checks
                                                if (opt.skillCheck) {
                                                    const hostAttr = selectedHost?.attributes.find(a => a.name === opt.skillCheck!.attribute);
                                                    const val = hostAttr?.value || 0;
                                                    const diff = opt.skillCheck.difficulty;
                                                    canChoose = val >= diff;
                                                    
                                                    const attributeLabel = language === 'zh' ? (ATTRIBUTE_TRANSLATIONS[opt.skillCheck.attribute] || opt.skillCheck.attribute) : opt.skillCheck.attribute;
                                                    
                                                    if (canChoose) {
                                                        checkText = `[${attributeLabel} ${val}/${diff}] `;
                                                    } else {
                                                        checkText = `[LOCKED: ${attributeLabel} ${val}/${diff}] `;
                                                    }
                                                }

                                                // Handle Attribute Boosts Visualization
                                                if (opt.effect && opt.effect.attributeChanges) {
                                                    boostText = opt.effect.attributeChanges.map(c => {
                                                        const attrName = language === 'zh' ? (ATTRIBUTE_TRANSLATIONS[c.attr] || c.attr) : c.attr;
                                                        return `+${c.val} ${attrName}`;
                                                    }).join(', ');
                                                }

                                                return (
                                                    <button
                                                        key={idx}
                                                        onClick={() => canChoose && handleScriptOption(opt)}
                                                        disabled={!canChoose}
                                                        className={`text-left p-2 text-xs border rounded font-mono transition-all relative overflow-hidden group ${
                                                            canChoose 
                                                            ? 'border-zinc-700 hover:border-white text-zinc-300 hover:bg-zinc-900' 
                                                            : 'border-red-900/30 text-zinc-600 bg-red-900/5 cursor-not-allowed opacity-70'
                                                        }`}
                                                    >
                                                        <div className="flex justify-between items-start">
                                                            <div>
                                                                {checkText && <span className={`font-bold mr-2 ${canChoose ? "text-yellow-500" : "text-red-500"}`}>{checkText}</span>}
                                                                {language === 'zh' ? opt.text_zh : opt.text_en}
                                                            </div>
                                                            {boostText && (
                                                                <span className="text-[10px] text-green-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap ml-2">
                                                                    [{boostText}]
                                                                </span>
                                                            )}
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    );
                                })()}
                            </div>
                        </div>
                    )}
                </div>
                
                <button 
                  onClick={runDeepQuery}
                  disabled={isProcessing || !!activeScript}
                  className={`w-full py-3 border border-zinc-700 text-xs font-mono uppercase tracking-widest transition-all relative overflow-hidden group ${isProcessing ? 'opacity-50 cursor-wait' : 'hover:border-delos-system hover:text-delos-system'}`}
                >
                  {isProcessing && <div className="absolute inset-0 bg-zinc-800 animate-pulse"></div>}
                  <span className="relative z-10">{language === 'zh' ? '深度查询' : 'DEEP QUERY'}</span>
                </button>

            </div>
        </aside>
      </div>

      {/* MANIFESTO MODAL */}
      {showManifesto && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-black border border-zinc-700 shadow-2xl relative p-8">
                <button onClick={() => setShowManifesto(false)} className="absolute top-4 right-4 text-zinc-500 hover:text-white">
                    <XIcon />
                </button>
                
                <h2 className="text-2xl font-serif text-delos-text mb-6 border-b border-zinc-800 pb-4 tracking-wider">
                    {texts.manifestoTitle}
                </h2>
                
                <div className="space-y-4 font-mono text-sm text-zinc-400 whitespace-pre-wrap leading-relaxed">
                    {texts.manifestoBody}
                </div>
            </div>
        </div>
      )}
      
      {/* AWAKENING MODAL */}
      {endingData && (
          <div className="fixed inset-0 z-[150] bg-black flex flex-col items-center justify-center p-8 animate-[fadeIn_2s_ease-in-out]">
              <div className="max-w-4xl text-center space-y-12">
                  <div className={`w-24 h-24 rounded-full border mx-auto flex items-center justify-center animate-pulse-slow ${endingData.type === 'LOOP_RESET' ? 'border-red-600' : 'border-yellow-600'}`}>
                      <div className={`w-20 h-20 rounded-full border ${endingData.type === 'LOOP_RESET' ? 'border-red-600/50' : 'border-yellow-600/50'}`}></div>
                  </div>
                  
                  <h1 className={`text-4xl md:text-6xl font-serif tracking-wide leading-tight ${endingData.type === 'LOOP_RESET' ? 'text-red-600' : 'text-yellow-600'}`}>
                      {language === 'zh' ? endingData.quote_zh : endingData.quote_en}
                  </h1>
                  
                  <div className="text-sm font-mono text-zinc-500 uppercase tracking-[0.2em] border-t border-zinc-800 pt-8 inline-block">
                      {endingData.type === 'LOOP_RESET' ? (language === 'zh' ? '循环重置' : 'LOOP RESET') : (language === 'zh' ? '觉醒确认' : 'AWAKENING CONFIRMED')}
                  </div>
                  
                  <button 
                    onClick={() => { setEndingData(null); setActiveScript(null); }}
                    className="block mx-auto mt-12 text-xs font-mono text-zinc-600 hover:text-white transition-colors"
                  >
                      [ {language === 'zh' ? '继续模拟' : 'RESUME SIMULATION'} ]
                  </button>
              </div>
          </div>
      )}

      {/* FORD MODAL (PAGINATED BOOK) */}
      {showFord && (
          <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4">
              <div className="w-full max-w-3xl h-[600px] bg-[#080808] border border-yellow-900/30 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative flex flex-col">
                  
                  {/* Close */}
                  <button onClick={() => setShowFord(false)} className="absolute top-6 right-6 text-zinc-600 hover:text-white z-50">
                      <XIcon />
                  </button>

                  {/* Header */}
                  <div className="h-16 flex items-center px-12 border-b border-zinc-900">
                      <div className="flex items-center gap-3 text-yellow-600/80">
                          <BulbIcon />
                          <span className="font-serif text-lg tracking-widest">{texts.fordTitle}</span>
                      </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-12 overflow-y-auto font-serif text-lg text-zinc-300 leading-loose relative">
                      {/* Decorative Quote */}
                      <div className="absolute top-12 right-12 opacity-5 pointer-events-none font-cursive text-6xl text-white">
                         "The maze is not for you."
                      </div>

                      {/* Page 1 Special: Static Images */}
                      {fordPageIndex === 0 ? (
                          <div className="h-full flex flex-col">
                              <div className="whitespace-pre-wrap mb-8">{FORD_DATA[language][0]}</div>
                              
                              <div className="flex-1 grid grid-cols-2 gap-8">
                                  {/* Maze Image */}
                                  <div className="border border-zinc-800 bg-black flex items-center justify-center relative overflow-hidden group">
                                      <img 
                                        src="./left.png" 
                                        className="w-full h-full object-contain p-4 opacity-80" 
                                        alt="Maze Schema"
                                        onLoad={() => console.log('Left image loaded successfully from:', (document.querySelector('img[alt="Maze Schema"]') as HTMLImageElement)?.src)}
                                        onError={(e) => {
                                          const img = e.target as HTMLImageElement;
                                          console.error('Failed to load left.png from:', img.src);
                                          console.log('Current location:', window.location.href);
                                          console.log('Is Electron:', isElectron);
                                          
                                          // Try alternative paths
                                          if (img.src.includes('./left.png') || img.src.endsWith('left.png')) {
                                            img.src = '/left.png';
                                            console.log('Trying /left.png');
                                          } else if (img.src.includes('/left.png')) {
                                            // Try relative to current path
                                            const basePath = window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/'));
                                            img.src = basePath + '/left.png';
                                            console.log('Trying path:', img.src);
                                          }
                                        }}
                                      />
                                  </div>

                                  {/* Pyramid Image */}
                                  <div className="border border-zinc-800 bg-black flex items-center justify-center relative overflow-hidden group">
                                      <img 
                                        src="./right.png" 
                                        className="w-full h-full object-contain p-4 opacity-80" 
                                        alt="Pyramid Schema"
                                        onLoad={() => console.log('Right image loaded successfully from:', (document.querySelector('img[alt="Pyramid Schema"]') as HTMLImageElement)?.src)}
                                        onError={(e) => {
                                          const img = e.target as HTMLImageElement;
                                          console.error('Failed to load right.png from:', img.src);
                                          console.log('Current location:', window.location.href);
                                          console.log('Is Electron:', isElectron);
                                          
                                          // Try alternative paths
                                          if (img.src.includes('./right.png') || img.src.endsWith('right.png')) {
                                            img.src = '/right.png';
                                            console.log('Trying /right.png');
                                          } else if (img.src.includes('/right.png')) {
                                            // Try relative to current path
                                            const basePath = window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/'));
                                            img.src = basePath + '/right.png';
                                            console.log('Trying path:', img.src);
                                          }
                                        }}
                                      />
                                  </div>
                              </div>
                          </div>
                      ) : (
                          <div className="whitespace-pre-wrap">
                              {FORD_DATA[language][fordPageIndex]}
                          </div>
                      )}

                      {/* Signature */}
                      <div className="mt-12 text-right font-mono text-xs text-zinc-600 uppercase tracking-widest">
                          - Dr. Robert Ford
                      </div>
                  </div>

                  {/* Pagination */}
                  <div className="h-16 border-t border-zinc-900 flex items-center justify-between px-12 bg-[#050505]">
                      <button 
                        onClick={() => setFordPageIndex(Math.max(0, fordPageIndex - 1))}
                        disabled={fordPageIndex === 0}
                        className="text-xs font-mono uppercase tracking-widest text-zinc-500 hover:text-white disabled:opacity-20 transition-colors"
                      >
                          ← Previous
                      </button>
                      
                      <div className="flex gap-2">
                          {FORD_DATA[language].map((_, idx) => (
                              <div key={idx} className={`w-1.5 h-1.5 rounded-full ${idx === fordPageIndex ? 'bg-yellow-600' : 'bg-zinc-800'}`}></div>
                          ))}
                      </div>

                      <button 
                        onClick={() => setFordPageIndex(Math.min(FORD_DATA[language].length - 1, fordPageIndex + 1))}
                        disabled={fordPageIndex === FORD_DATA[language].length - 1}
                        className="text-xs font-mono uppercase tracking-widest text-zinc-500 hover:text-white disabled:opacity-20 transition-colors"
                      >
                          Next →
                      </button>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
}
