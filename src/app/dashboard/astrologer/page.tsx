import { UploadModal } from "@/components/UploadModal";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import { Clock, Users, Headphones, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

interface Session {
  id: string;
  clientName: string;
  date: string;
  duration: string;
  status: string;
}

export default function AstrologerDashboard() {
    const navigate = useNavigate();
    const [sessions, setSessions] = useState<Session[]>([]);

    useEffect(() => {
        fetch('http://localhost:3001/api/astrologer/sessions')
            .then(res => res.json())
            .then(data => setSessions(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="min-h-screen bg-slate-950 flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-slate-900 bg-slate-950 p-6 flex flex-col justify-between hidden md:flex">
                <div>
                    <div className="flex items-center gap-2 mb-10 text-slate-100 font-bold text-xl">
                        <div className="bg-amber-500 p-2 rounded-lg"><Headphones className="w-5 h-5 text-amber-950" /></div>
                        Pandit Portal
                    </div>
                    <nav className="space-y-4">
                        <div className="text-slate-400 hover:text-slate-100 flex items-center gap-3 cursor-pointer transition-colors bg-slate-900 py-2 px-3 rounded-md border border-slate-800">
                            <Clock className="w-4 h-4" /> Recent Sessions
                        </div>
                        <div className="text-slate-500 hover:text-slate-300 flex items-center gap-3 cursor-pointer transition-colors px-3 py-2">
                            <Users className="w-4 h-4" /> Client List
                        </div>
                    </nav>
                </div>
                <div 
                    className="text-slate-500 hover:text-red-400 flex items-center gap-2 cursor-pointer text-sm"
                    onClick={() => navigate('/login')}
                >
                    <LogOut className="w-4 h-4" /> Sign Out
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto w-full relative">
                 {/* Top Background Glow */}
                 <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[100px] rounded-full pointer-events-none" />

                <header className="flex justify-between items-end mb-10 relative z-10 w-full">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-100 tracking-tight">Welcome back, Pandit Ji</h1>
                        <p className="text-slate-400 mt-1">Here is a summary of your recent recording uploads.</p>
                    </div>
                    <UploadModal />
                </header>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 relative z-10 w-full">
                    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
                        <div className="text-slate-400 text-sm font-medium mb-2">Total Recordings</div>
                        <div className="text-4xl font-bold text-slate-100">142</div>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
                        <div className="text-slate-400 text-sm font-medium mb-2">Hours Logged</div>
                        <div className="text-4xl font-bold text-amber-500">1,024<span className="text-lg text-slate-500 ml-1">hrs</span></div>
                    </div>
                    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
                        <div className="text-slate-400 text-sm font-medium mb-2">Pending processing</div>
                        <div className="text-4xl font-bold text-indigo-400">1</div>
                    </div>
                </div>

                {/* Data Table */}
                <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-1 relative z-10 w-full overflow-hidden backdrop-blur-sm">
                    <Table>
                        <TableHeader className="bg-slate-950/50">
                            <TableRow className="border-slate-800 hover:bg-transparent">
                                <TableHead className="text-slate-400">Recording ID</TableHead>
                                <TableHead className="text-slate-400">Client</TableHead>
                                <TableHead className="text-slate-400">Date</TableHead>
                                <TableHead className="text-slate-400">Duration</TableHead>
                                <TableHead className="text-right text-slate-400">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sessions.map((session) => (
                                <TableRow key={session.id} className="border-slate-800/50 hover:bg-slate-800/20 transition-colors">
                                    <TableCell className="font-medium text-slate-300">{session.id}</TableCell>
                                    <TableCell className="text-slate-300">{session.clientName}</TableCell>
                                    <TableCell className="text-slate-400">{format(new Date(session.date), 'MMM dd, yyyy')}</TableCell>
                                    <TableCell className="text-slate-400">{session.duration}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge 
                                            variant="outline" 
                                            className={
                                                session.status === 'completed' || session.status === 'ready' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 
                                                session.status === 'processing' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 animate-pulse' :
                                                'bg-red-500/10 text-red-400 border-red-500/20'
                                            }
                                        >
                                            {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </main>
        </div>
    );
}
