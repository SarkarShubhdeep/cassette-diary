"use client";

import { gsap } from "gsap";
import { useRef, useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { BottomBar } from "@/components/bottom-bar";
import { sampleEntries, DiaryEntry } from "@/lib/sample-data";

export default function Home() {
    const [isRecording, setIsRecording] = useState(false);
    const [entries, setEntries] = useState<DiaryEntry[]>(sampleEntries);
    const [currentEntryId, setCurrentEntryId] = useState(sampleEntries[0].id);
    const [text, setText] = useState(sampleEntries[0].content);
    const [showScrollbar, setShowScrollbar] = useState(false);
    const [scrollThumb, setScrollThumb] = useState({ top: 0, height: 0 });
    const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const sidebarRef = useRef<HTMLDivElement | null>(null);
    const contentRef = useRef<HTMLDivElement | null>(null);

    const handleStartRecording = () => {
        setIsRecording(true);
    };

    const handleStopRecording = () => {
        setIsRecording(false);
    };

    const updateThumb = (el: HTMLTextAreaElement | null) => {
        if (!el) return;

        const { scrollTop, scrollHeight, clientHeight } = el;

        if (scrollHeight <= clientHeight) {
            setScrollThumb({ top: 0, height: 0 });
            return;
        }

        const scrollable = scrollHeight - clientHeight;
        const height = (clientHeight / scrollHeight) * 100;
        const maxTop = 100 - height;
        const top = (scrollTop / scrollable) * maxTop;

        setScrollThumb({ top, height });
    };

    const showScrollbarTemporarily = () => {
        setShowScrollbar(true);

        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }

        scrollTimeoutRef.current = setTimeout(() => {
            setShowScrollbar(false);
        }, 1000);
    };

    const handleScroll = (event: React.UIEvent<HTMLTextAreaElement>) => {
        const el = event.currentTarget;
        updateThumb(el);
        showScrollbarTemporarily();
    };

    const handleMouseMove = () => {
        if (textareaRef.current) {
            updateThumb(textareaRef.current);
        }
        showScrollbarTemporarily();
    };

    const toggleSidebar = () => {
        const sidebar = sidebarRef.current;
        const content = contentRef.current;

        if (!sidebar || !content) return;

        if (!isSidebarOpen) {
            gsap.to(sidebar, {
                x: 0,
                duration: 0.4,
                ease: "power3.out",
            });
            gsap.to(content, {
                x: 260,
                duration: 0.4,
                ease: "power3.out",
            });
        } else {
            gsap.to(sidebar, {
                x: -260,
                duration: 0.4,
                ease: "power3.inOut",
            });
            gsap.to(content, {
                x: 0,
                duration: 0.4,
                ease: "power3.inOut",
            });
        }

        setIsSidebarOpen((prev) => !prev);
    };

    const handleSelectEntry = (id: string) => {
        const entry = entries.find((e) => e.id === id);
        if (entry) {
            setCurrentEntryId(id);
            setText(entry.content);
            if (textareaRef.current) {
                textareaRef.current.scrollTop = 0;
                updateThumb(textareaRef.current);
            }
        }
    };

    const handleAddEntry = () => {
        const newEntry: DiaryEntry = {
            id: Date.now().toString(),
            fileName: "New Entry",
            date: new Date().toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
            }),
            content: "",
        };
        setEntries([newEntry, ...entries]);
        setCurrentEntryId(newEntry.id);
        setText("");
    };

    const handleSave = () => {
        const updatedEntries = entries.map((entry) =>
            entry.id === currentEntryId ? { ...entry, content: text } : entry
        );
        setEntries(updatedEntries);
        console.log("Entry saved");
    };

    const handleDelete = () => {
        if (entries.length <= 1) return;
        const filteredEntries = entries.filter((e) => e.id !== currentEntryId);
        setEntries(filteredEntries);
        setCurrentEntryId(filteredEntries[0].id);
        setText(filteredEntries[0].content);
    };

    const currentEntry = entries.find((e) => e.id === currentEntryId);
    return (
        <div className="relative min-h-screen font-sans dark:bg-black overflow-hidden">
            <Sidebar
                sidebarRef={sidebarRef}
                entries={entries}
                currentEntryId={currentEntryId}
                onSelectEntry={handleSelectEntry}
                onAddEntry={handleAddEntry}
            />

            <div
                ref={contentRef}
                className="flex min-h-screen items-center justify-center"
            >
                {/* Content area */}
                <div
                    className="relative flex flex-col flex-1 gap-2 max-w-2xl w-full min-h-screen "
                    onMouseMove={handleMouseMove}
                >
                    <textarea
                        ref={textareaRef}
                        className="font-mono w-full h-full bg-transparent px-4 py-40 outline-none flex-1 textarea-no-scrollbar"
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        onScroll={handleScroll}
                    />
                    {scrollThumb.height > 0 && (
                        <div className="pointer-events-none absolute inset-y-0 right-2">
                            <div
                                className={`absolute right-0 w-1.5 rounded-full bg-foreground/40 transition-opacity duration-150 ${
                                    showScrollbar ? "opacity-100" : "opacity-0"
                                }`}
                                style={{
                                    top: `${scrollThumb.top}%`,
                                    height: `${scrollThumb.height}%`,
                                }}
                            />
                        </div>
                    )}
                </div>

                <BottomBar
                    isSidebarOpen={isSidebarOpen}
                    isRecording={isRecording}
                    currentFileName={currentEntry?.date || ""}
                    onToggleSidebar={toggleSidebar}
                    onStartRecording={handleStartRecording}
                    onStopRecording={handleStopRecording}
                    onSave={handleSave}
                    onDelete={handleDelete}
                />
            </div>
        </div>
    );
}
