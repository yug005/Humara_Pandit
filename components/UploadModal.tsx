import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UploadCloud, FileAudio } from "lucide-react";
import { useState } from "react";

export function UploadModal() {
  const [file, setFile] = useState<File | null>(null);
  const [consultationId, setConsultationId] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file || !consultationId) return;
    setUploading(true);
    
    const formData = new FormData();
    formData.append('audio', file);
    formData.append('consultationId', consultationId);

    try {
      const response = await fetch('http://localhost:3001/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        alert("Upload successful!");
        window.location.reload(); // Quick refresh to show new data
      } else {
        alert("Upload failed.");
      }
    } catch (err) {
      console.error(err);
      alert("Error during upload");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-amber-500 hover:bg-amber-600 text-amber-950 font-semibold shadow-amber-500/20 shadow-lg">
          <UploadCloud className="w-4 h-4 mr-2" /> Upload New Consultation
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-slate-900 border-slate-800 text-slate-100">
        <DialogHeader>
          <DialogTitle>Upload Recording</DialogTitle>
          <DialogDescription className="text-slate-400">
            Select the audio file and assign it to a client's ID. This will process securely in the vault.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="consultation-id" className="text-right text-slate-300">
              Consultation ID
            </Label>
            <Input 
              id="consultation-id" 
              placeholder="session-2" 
              className="col-span-3 bg-slate-950/50 border-slate-800" 
              value={consultationId}
              onChange={(e) => setConsultationId(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right text-slate-300">
              Date
            </Label>
            <Input id="date" type="date" className="col-span-3 bg-slate-950/50 border-slate-800" defaultValue={new Date().toISOString().split('T')[0]} />
          </div>
          
          <div className="mt-2 border-2 border-dashed border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center text-slate-400 bg-slate-950/30 hover:bg-slate-800/30 transition-colors cursor-pointer"
               onClick={() => document.getElementById('audio-upload')?.click()}>
            <input 
              type="file" 
              id="audio-upload" 
              className="hidden" 
              accept="audio/*" 
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            {file ? (
                <div className="flex flex-col items-center gap-2">
                    <FileAudio className="w-8 h-8 text-amber-500" />
                    <span className="text-sm font-medium text-slate-200">{file.name}</span>
                    <span className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                </div>
            ) : (
                <div className="flex flex-col items-center gap-2">
                    <UploadCloud className="w-8 h-8 opacity-50" />
                    <span className="text-sm">Click to browse or drag file here</span>
                    <span className="text-xs opacity-50">MP3, WAV up to 50MB</span>
                </div>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button 
            onClick={handleUpload} 
            disabled={!file || !consultationId || uploading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white w-full"
          >
            {uploading ? "Uploading..." : "Begin Secure Upload"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
