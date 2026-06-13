import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Moon, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = (role: 'astrologer' | 'client') => {
    navigate(`/dashboard/${role}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-amber-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="z-10 flex flex-col items-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-amber-500 flex items-center justify-center mb-4 shadow-xl shadow-amber-500/10">
          <Moon className="text-white w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Hamara Pandit Vault</h1>
        <p className="text-slate-400">Secure Consultation Recordings</p>
      </div>

      <Tabs defaultValue="client" className="w-full max-w-[400px] z-10">
        <TabsList className="grid w-full grid-cols-2 mb-6 bg-slate-900/80 border border-slate-800 backdrop-blur-sm">
          <TabsTrigger value="client">Client</TabsTrigger>
          <TabsTrigger value="astrologer">Astrologer</TabsTrigger>
        </TabsList>
        <TabsContent value="client">
          <Card className="border-slate-800 bg-slate-900/60 backdrop-blur-md shadow-2xl">
            <CardHeader>
              <CardTitle>Client Login</CardTitle>
              <CardDescription>Listen to your recent consultations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="c-email">Email</Label>
                <Input id="c-email" placeholder="client@example.com" className="bg-slate-950/50 border-slate-800" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="c-pass">Password</Label>
                <Input id="c-pass" type="password" className="bg-slate-950/50 border-slate-800" />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => handleLogin('client')} className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold gap-2">
                <Sparkles className="w-4 h-4" /> Enter Vault
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="astrologer">
          <Card className="border-slate-800 bg-slate-900/60 backdrop-blur-md shadow-2xl">
            <CardHeader>
              <CardTitle>Astrologer Portal</CardTitle>
              <CardDescription>Manage and upload your recordings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="a-email">Pandit ID / Email</Label>
                <Input id="a-email" placeholder="pandit@hamara.com" className="bg-slate-950/50 border-slate-800" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="a-pass">PIN Code</Label>
                <Input id="a-pass" type="password" className="bg-slate-950/50 border-slate-800" />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => handleLogin('astrologer')} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
                Access Dashboard
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
      
      <div className="mt-8 text-xs text-slate-500 z-10 flex gap-4">
        <span>Terms of Service</span>
        <span>Privacy Policy</span>
        <span>Support</span>
      </div>
    </div>
  );
}
