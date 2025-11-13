"use client";

import { Button } from "@/components/ui/button";
import { AudioWaveform, Folder, Save, Trash } from "lucide-react";
import { useState } from "react";

const speech =
    "I woke up late today at around 10 AM, wasn't feeling it then too so slept in another hour. I'll try to wake up at 6 AM tomorrow. Finally got out of bed at 11 ish. Hydrated, little bit of stretching, shower, coffee, and then there was the weekly meeting from 12:00 PM. Joined few minutes late but the meeting was really short like 10 mins max I think. Boiled some eggs for lunch, and spent the afternoon looking for jobs...";

export default function Home() {
    const [isRecording, setIsRecording] = useState(false);

    const handleStartRecording = () => {
        setIsRecording(true);
    };

    const handleStopRecording = () => {
        setIsRecording(false);
    };
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <div className="flex flex-col items-center gap-2 max-w-2xl px-4 py-40">
                <p className="font-mono">
                    {speech}
                    {speech}
                    {speech}
                    {speech}
                    {speech}
                    {speech}
                    {speech}
                    {speech}
                    {speech}
                    {speech}
                    {speech}
                </p>
            </div>

            <div className="fixed bg-background/10 bottom-10 left-10 z-10 gap-2 rounded-full backdrop-blur-xl p-3 pr-5 flex items-center justify-center">
                <Button
                    className="h-16 w-16 rounded-full"
                    variant="outline"
                    size="icon-lg"
                >
                    <Folder />
                </Button>
                Nov 13, 1:39 AM
            </div>

            {/* Mic Button */}
            <div className="fixed bg-background/10 bottom-10 right-10 z-10 space-x-2 rounded-full backdrop-blur-xl p-3">
                <Button
                    className="h-16 w-16 rounded-full shadow-2xl border-destructive/40 bg-destructive/10 hover:bg-destructive/20 text-destructive hover:text-destructive"
                    size="icon-lg"
                    variant="outline"
                >
                    <Trash className="w-12 h-12" />
                </Button>
                <Button
                    className="h-16 w-16 rounded-full shadow-2xl"
                    size="icon-lg"
                    variant="outline"
                >
                    <Save className="w-12 h-12" />
                </Button>
                <Button
                    onClick={
                        isRecording ? handleStopRecording : handleStartRecording
                    }
                    className="h-16 w-16 rounded-full shadow-2xl items-center justify-center"
                    size="icon-lg"
                >
                    {isRecording ? (
                        <div className="w-4 h-4 bg-destructive rounded-full animate-pulse" />
                    ) : (
                        <AudioWaveform className="w-12 h-12" />
                    )}
                </Button>
            </div>
        </div>
    );
}
