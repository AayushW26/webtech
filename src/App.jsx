import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Flag } from 'lucide-react';

export default function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      const startTime = Date.now() - time;
      timerRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const handleStartStop = () => setIsRunning((prev) => !prev);

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    if (isRunning) {
      setLaps((prevLaps) => [time, ...prevLaps]);
    }
  };

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    const pad = (num) => num.toString().padStart(2, '0');

    return {
      main: `${pad(minutes)}:${pad(seconds)}`,
      ms: pad(milliseconds),
    };
  };

  const formatted = formatTime(time);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-800 shadow-2xl flex flex-col items-center">
        
        <h1 className="text-sm font-semibold tracking-widest text-slate-400 uppercase mb-8">
          Stopwatch
        </h1>

        {/* Clock Display */}
        <div className="flex items-baseline mb-10 font-mono tracking-tight">
          <span className="text-6xl md:text-7xl font-bold text-slate-100">
            {formatted.main}
          </span>
          <span className="text-2xl md:text-3xl font-semibold text-cyan-400 ml-2">
            .{formatted.ms}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mb-8 w-full">
          <button
            onClick={handleLap}
            disabled={!isRunning}
            className="p-4 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-slate-300 active:scale-95"
            title="Lap"
          >
            <Flag className="w-6 h-6" />
          </button>

          <button
            onClick={handleStartStop}
            className={`p-5 rounded-full transition-all duration-200 active:scale-95 shadow-lg ${
              isRunning
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30'
                : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-cyan-500/20'
            }`}
            title={isRunning ? 'Pause' : 'Start'}
          >
            {isRunning ? (
              <Pause className="w-8 h-8 fill-current" />
            ) : (
              <Play className="w-8 h-8 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={handleReset}
            disabled={time === 0 && !isRunning}
            className="p-4 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-slate-300 active:scale-95"
            title="Reset"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>

        {/* Lap List */}
        {laps.length > 0 && (
          <div className="w-full border-t border-slate-800/80 pt-4 max-h-48 overflow-y-auto pr-1">
            <div className="space-y-2">
              {laps.map((lapTime, index) => {
                const lapFormatted = formatTime(lapTime);
                const lapNumber = laps.length - index;
                return (
                  <div
                    key={index}
                    className="flex justify-between items-center text-sm py-2 px-3 rounded-lg bg-slate-800/30 border border-slate-800/50"
                  >
                    <span className="text-slate-400 font-medium">Lap {lapNumber}</span>
                    <span className="font-mono text-slate-200">
                      {lapFormatted.main}
                      <span className="text-cyan-400">.{lapFormatted.ms}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}