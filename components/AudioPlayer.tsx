import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { format } from "date-fns";
import { Play, Pause, FastForward, Rewind, Volume2, X } from "lucide-react";
import { useState, useEffect } from "react";

interface AudioPlayerProps {
  track: {
    id: string;
    date: Date | string;
    duration: string;
    astrologerName: string;
    audioUrl: string;
  } | null;
  onClose: () => void;
}

export function AudioPlayer({ track, onClose }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState([0]);
  const [audio] = useState(() => new Audio());

  useEffect(() => {
    if (track) {
      audio.src = track.audioUrl;
      audio.load();
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [track, audio]);

  useEffect(() => {
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, audio]);

  useEffect(() => {
    const updateProgress = () => {
      if (audio.duration) {
        setProgress([(audio.currentTime / audio.duration) * 100]);
      }
    };
    audio.addEventListener('timeupdate', updateProgress);
    return () => audio.removeEventListener('timeupdate', updateProgress);
  }, [audio]);

  const handleSeek = (value: number[]) => {
    setProgress(value);
    if (audio.duration) {
      audio.currentTime = (value[0] / 100) * audio.duration;
    }
  };

  if (!track) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 z-50 animate-in slide-in-from-bottom-10 fade-in duration-300 pointer-events-none">
      <div className="max-w-4xl mx-auto bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl shadow-black/50 p-4 flex flex-col md:flex-row items-center gap-4 pointer-events-auto relative overflow-hidden">
        
        {/* Progress Background Hint */}
        <div 
            className="absolute top-0 left-0 bottom-0 bg-indigo-900/20 pointer-events-none transition-all duration-300"
            style={{ width: `${progress[0]}%` }}
        />

        {/* Track Info */}
        <div className="flex-shrink-0 flex items-center gap-4 w-full md:w-1/3">
          <div className="w-12 h-12 bg-indigo-950 border border-indigo-900 rounded-lg flex items-center justify-center text-amber-500 font-bold">
            {track.astrologerName.charAt(0)}
          </div>
          <div>
            <h4 className="text-slate-100 font-medium text-sm line-clamp-1">Consultation with {track.astrologerName}</h4>
            <p className="text-slate-400 text-xs">{format(new Date(track.date), 'MMMM do, yyyy')} • {track.duration}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex-1 w-full flex flex-col items-center gap-2">
            <div className="flex items-center gap-6">
                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-100 hidden sm:flex">
                    <Rewind className="w-4 h-4" />
                </Button>
                <Button 
                    size="icon" 
                    className="w-12 h-12 rounded-full bg-amber-500 hover:bg-amber-600 text-amber-950 shadow-lg shadow-amber-500/20"
                    onClick={() => setIsPlaying(!isPlaying)}
                >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                </Button>
                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-100 hidden sm:flex">
                    <FastForward className="w-4 h-4" />
                </Button>
            </div>
            <div className="w-full flex items-center gap-3 max-w-md">
                <span className="text-[10px] text-slate-500 font-mono">00:00</span>
                <Slider 
                    value={progress} 
                    max={100} 
                    step={1} 
                    onValueChange={handleSeek}
                    className="cursor-pointer"
                />
                <span className="text-[10px] text-slate-500 font-mono">{track.duration}</span>
            </div>
        </div>

        {/* Actions */}
        <div className="hidden md:flex flex-shrink-0 w-1/3 justify-end items-center gap-4">
           <Volume2 className="w-4 h-4 text-slate-400" />
           <div className="w-24">
             <Slider defaultValue={[100]} max={100} step={1} onValueChange={(v) => audio.volume = v[0] / 100} />
           </div>
           <div className="w-px h-6 bg-slate-800 mx-2" />
           <Button variant="ghost" size="icon" className="text-slate-500 hover:text-slate-300" onClick={onClose}>
                <X className="w-5 h-5" />
           </Button>
        </div>

        {/* Mobile Close */}
        <Button variant="ghost" size="icon" className="absolute top-2 right-2 md:hidden text-slate-500" onClick={onClose}>
            <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
