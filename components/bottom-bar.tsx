"use client";

import { Button } from "@/components/ui/button";
import { AudioWaveform, ChevronLeft, Folder, Save, Trash } from "lucide-react";

interface BottomBarProps {
    isSidebarOpen: boolean;
    isRecording: boolean;
    currentFileName: string;
    onToggleSidebar: () => void;
    onStartRecording: () => void;
    onStopRecording: () => void;
    onSave: () => void;
    onDelete: () => void;
}

export function BottomBar({
    isSidebarOpen,
    isRecording,
    currentFileName,
    onToggleSidebar,
    onStartRecording,
    onStopRecording,
    onSave,
    onDelete,
}: BottomBarProps) {
    return (
        <div className="fixed bottom-10 left-10 z-10 right-10 flex items-center justify-between">
            {/* Files Button and file name */}
            <div className="bg-background/10 gap-2 rounded-full backdrop-blur-xl p-3 pr-5 flex items-center justify-center">
                <Button
                    className="h-16 w-16 rounded-full"
                    variant="outline"
                    size="icon-lg"
                    onClick={onToggleSidebar}
                >
                    {isSidebarOpen ? (
                        <span>
                            <ChevronLeft />
                        </span>
                    ) : (
                        ""
                    )}
                    <Folder />
                </Button>
                {currentFileName}
            </div>

            {/* Right Buttons */}
            <div className="bg-background/10 z-10 space-x-2 rounded-full backdrop-blur-xl p-3">
                <Button
                    className="h-16 w-16 rounded-full shadow-2xl border-destructive/40 bg-destructive/10 hover:bg-destructive/20 text-destructive hover:text-destructive"
                    size="icon-lg"
                    variant="outline"
                    onClick={onDelete}
                >
                    <Trash className="w-12 h-12" />
                </Button>
                <Button
                    className="h-16 w-16 rounded-full shadow-2xl"
                    size="icon-lg"
                    variant="outline"
                    onClick={onSave}
                >
                    <Save className="w-12 h-12" />
                </Button>
                <Button
                    onClick={isRecording ? onStopRecording : onStartRecording}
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
