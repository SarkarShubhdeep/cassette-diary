"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface DiaryEntry {
    id: string;
    fileName: string;
    content: string;
    date: string;
}

interface SidebarProps {
    sidebarRef: React.RefObject<HTMLDivElement | null>;
    entries: DiaryEntry[];
    currentEntryId: string;
    onSelectEntry: (id: string) => void;
    onAddEntry: () => void;
}

export function Sidebar({
    sidebarRef,
    entries,
    currentEntryId,
    onSelectEntry,
    onAddEntry,
}: SidebarProps) {
    return (
        <div
            ref={sidebarRef}
            className="fixed left-0 top-0 bottom-0 z-20 w-64 bg-background/95 border-r border-border -translate-x-full"
        >
            <div className="flex flex-col h-full">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                    <span className="font-medium">Entries</span>
                    <Button
                        size="icon-lg"
                        variant="outline"
                        className="rounded-full"
                        onClick={onAddEntry}
                    >
                        <Plus />
                    </Button>
                </div>
                <div className="flex-1 overflow-y-auto text-sm">
                    <ul className="space-y-1 px-3 py-2">
                        {entries.map((entry) => (
                            <li
                                key={entry.id}
                                className={`rounded-md px-2 py-2 cursor-pointer transition-colors ${
                                    currentEntryId === entry.id
                                        ? "bg-secondary/40"
                                        : "hover:bg-secondary/50"
                                }`}
                                onClick={() => onSelectEntry(entry.id)}
                            >
                                <div className="font-medium">
                                    {entry.fileName}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    {entry.date}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
