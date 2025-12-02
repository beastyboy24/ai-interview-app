import { useState, useEffect, useRef } from 'react';

export default function VoiceInput({ onTranscript, onInterim, silenceMs = 20000 }) {
  const [isListening, setIsListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef(null);
  const finalTranscriptRef = useRef('');
  const interimRef = useRef('');
  const silenceTimerRef = useRef(null);
  const intentionallyStoppedRef = useRef(false);

  useEffect(() => {
    if (!('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      setSupported(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';

    const resetSilenceTimer = () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      // finalize after silenceMs of no results
      silenceTimerRef.current = setTimeout(() => {
        // only finalize if there's some accumulated text
        if (finalTranscriptRef.current.trim() || interimRef.current.trim()) {
          finalizeAndStop();
        }
      }, silenceMs);
    };

    const finalizeAndStop = () => {
      try {
        intentionallyStoppedRef.current = true;
        rec.stop();
      } catch (e) {
        // ignore
      }
      const sentence = (finalTranscriptRef.current + ' ' + interimRef.current).trim();
      if (sentence) {
        onTranscript(sentence);
      }
      // reset buffers
      finalTranscriptRef.current = '';
      interimRef.current = '';
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }
      setIsListening(false);
    };

    rec.onresult = (event) => {
      // if there are new results, process only them (avoid reprocessing old results)
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0].transcript;
        if (result.isFinal) {
          finalTranscriptRef.current += (text + ' ');
          // clear interim when final received
          interimRef.current = '';
        } else {
          interimRef.current = text;
        }
      }

      // reset silence timer because user just spoke (interim or final)
      resetSilenceTimer();

      // if consumer wants live interim updates, call it (this will not be pushed to chat as final)
      if (typeof onInterim === 'function') {
        const live = (finalTranscriptRef.current + interimRef.current).trim();
        onInterim(live);
      }
    };

    rec.onerror = (e) => {
      console.error('Speech recognition error', e.error);
      // stop and finalize if error occurs
      if (finalTranscriptRef.current.trim() || interimRef.current.trim()) {
        const sentence = (finalTranscriptRef.current + ' ' + interimRef.current).trim();
        onTranscript(sentence);
      }
      finalTranscriptRef.current = '';
      interimRef.current = '';
      setIsListening(false);
    };

    // If recognition stops unexpectedly while we intended to listen, restart it.
    rec.onend = () => {
      if (isListening && !intentionallyStoppedRef.current) {
        // small delay to avoid tight restart loops on some browsers
        setTimeout(() => {
          try {
            rec.start();
          } catch (e) {
            console.warn('Restart start error', e);
          }
        }, 250);
      } else {
        // ended because user stopped or we finalized
        intentionallyStoppedRef.current = false;
      }
    };

    recognitionRef.current = rec;

    return () => {
      try {
        recognitionRef.current && recognitionRef.current.stop();
      } catch (e) {}
      recognitionRef.current = null;
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }
    };
  }, [onTranscript, onInterim, silenceMs, isListening]);

  const startListening = () => {
    if (!recognitionRef.current) return;
    intentionallyStoppedRef.current = false;
    finalTranscriptRef.current = '';
    interimRef.current = '';
    try {
      recognitionRef.current.start();
      setIsListening(true);
      // start silence timer in case speech never occurs
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = setTimeout(() => {
        // no speech detected within silenceMs after starting -> finalize empty (no-op)
        if (finalTranscriptRef.current.trim() || interimRef.current.trim()) {
          const sentence = (finalTranscriptRef.current + ' ' + interimRef.current).trim();
          onTranscript(sentence);
        }
        finalTranscriptRef.current = '';
        interimRef.current = '';
        setIsListening(false);
      }, silenceMs);
    } catch (e) {
      console.warn('SpeechRecognition start error', e);
    }
  };

  const stopListening = () => {
    if (!recognitionRef.current) return;
    intentionallyStoppedRef.current = true;
    // finalize and stop: compose sentence from finals + current interim
    try {
      recognitionRef.current.stop();
    } catch (e) {}

    const sentence = (finalTranscriptRef.current + ' ' + interimRef.current).trim();
    if (sentence) onTranscript(sentence);

    finalTranscriptRef.current = '';
    interimRef.current = '';
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    setIsListening(false);
  };

  const toggle = () => {
    if (isListening) stopListening();
    else startListening();
  };

  if (!supported) return null;

  return (
    <button
      onClick={toggle}
      className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all shadow-md ${
        isListening
          ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
          : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-300'
      }`}
    >
      {isListening ? 'Stop Recording' : 'Start Recording'}
    </button>
  );
}
