import { AudioPlayer } from "@/components/AudioPlayer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { format } from "date-fns";
import { Library, PlayCircle, LogOut, Clock, CalendarDays } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useEffect } from "react";

interface Recording {
  id: string;
  astrologerName: string;
  date: string;
  duration: string;
  audioUrl: string;
  topic?: string;
}

export default function ClientDashboard() {
  const navigate = useNavigate();
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [activeTrack, setActiveTrack] = useState<Recording | null>(null);

  useEffect(() => {
    fetch('http://localhost:3001/api/client/recordings')
      .then(res => res.json())
      .then(data => setRecordings(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col pt-16 md:pt-0">
      
      {/* Top Navbar */}
      <nav className="fixed md:static top-0 left-0 right-0 h-16 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md z-40 px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-100 font-bold text-lg tracking-tight">
          <div className="bg-amber-500 p-1.5 rounded-md shadow-md shadow-amber-500/20">
            <Library className="w-4 h-4 text-amber-950" />
          </div>
          My Secure Vault
        </div>
        <button 
            className="text-slate-500 hover:text-red-400 flex items-center gap-2 text-sm font-medium transition-colors"
            onClick={() => navigate('/login')}
        >
            <span className="hidden sm:inline">Sign Out</span> <LogOut className="w-4 h-4" />
        </button>
      </nav>

      <main className="flex-1 p-6 md:p-10 w-full max-w-7xl mx-auto relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-amber-600/5 blur-[150px] rounded-full pointer-events-none" />

        <header className="mb-12 relative z-10">
          <h1 className="text-3xl font-bold text-slate-100">Your Sessions</h1>
          <p className="text-slate-400 mt-2 max-w-2xl">
            Access your past consultation recordings securely. Audio files are automatically moved to cold storage after 60 days.
          </p>
        </header>

        {/* Grid layout for recordings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10 pb-32">
            {recordings.map((rec) => (
                <Card 
                    key={rec.id} 
                    className={`bg-slate-900/40 border-slate-800 hover:border-amber-500/50 hover:bg-slate-800/40 transition-all cursor-pointer group flex flex-col ${activeTrack?.id === rec.id ? 'border-amber-500 ring-1 ring-amber-500/50' : ''}`}
                    onClick={() => setActiveTrack(rec)}
                >
                    <CardHeader className="pb-3 relative overflow-hidden flex-none">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors" />
                        <div className="flex justify-between items-start mb-2 relative z-10">
                            <Badge variant="secondary" className="bg-slate-950 text-slate-300 font-mono text-xs">{rec.id}</Badge>
                            <PlayCircle className={`w-8 h-8 transition-colors ${activeTrack?.id === rec.id ? 'text-amber-500' : 'text-slate-700 group-hover:text-slate-500'}`} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-200 line-clamp-1 relative z-10">{rec.topic || "Consultation Session"}</h3>
                    </CardHeader>
                    <CardContent className="flex-1 relative z-10 flex flex-col gap-2">
                        <div className="flex items-center text-slate-400 text-sm gap-2">
                            <Library className="w-4 h-4 text-indigo-400" />
                            {rec.astrologerName}
                        </div>
                        <div className="flex items-center text-slate-500 text-sm gap-2">
                            <CalendarDays className="w-4 h-4" />
                            {format(new Date(rec.date), 'MMM dd, yyyy')}
                        </div>
                    </CardContent>
                    <CardFooter className="pt-2 border-t border-slate-800/50 mt-auto text-slate-500 font-mono text-xs flex justify-between items-center relative z-10">
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Duration</span>
                        {rec.duration}
                    </CardFooter>
                </Card>
            ))}
            
            {/* Skeleton / Future locked state */}
             <Card className="bg-slate-950/20 border-slate-800/50 border-dashed flex flex-col items-center justify-center text-slate-600 min-h-[220px]">
                <Clock className="w-8 h-8 mb-3 opacity-20" />
                <span className="text-sm">Future sessions will appear here</span>
            </Card>
        </div>

      </main>

      <AudioPlayer track={activeTrack} onClose={() => setActiveTrack(null)} />
    </div>
  );
}
