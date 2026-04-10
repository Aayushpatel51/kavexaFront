"use client";

import { Button } from "@/components/ui/button";
import { ArrowUp, Badge } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useRef, useState, useEffect } from "react";
import { useGenerateAndRunTest, useChatHistory } from "@/lib/hooks/useTestGenerator";
import { ScrollArea } from "@/components/ui/scroll-area";
import AiTestResults from "./ai-test-results";

export default function AiChat() {
    const { data: chatHistory, isLoading, isError } = useChatHistory();
    const { mutate, isPending, data, error } = useGenerateAndRunTest();

    console.log(chatHistory)

    const bottomRef = useRef<HTMLDivElement | null>(null);

    const [messages, setMessages] = useState<{
        content: string;
        aiResponse?: any;
    }[]>([]);
    const [input, setInput] = useState("");

    const handleSend = async () => {
        if (!input.trim()) return;

        const urlMatch = input.match(/https?:\/\/[^\s]+/);
        const url = urlMatch ? urlMatch[0] : null;

        const remainingText = url
            ? input.replace(url, '').trim()
            : input;

        mutate({
            url: url,
            testContext: remainingText,
            browser: 'chromium',
            credentials: {
                username: '',
                password: '',
            },
        });

        setMessages(prev => [...prev, { content: input }]);

        setInput("");
    };

    useEffect(() => {
        console.log(data)
        if (data) {
            setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = {
                    ...updated[updated.length - 1],
                    aiResponse: data.data,
                };
                return updated;
            });
        }
    }, [data]);

    useEffect(() => {
        chatHistory?.data.forEach((entry: any) => {
            setMessages([{ content: entry.userMessage, aiResponse: entry.AiMessage }]);
        })
    }, [chatHistory]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            <div className="flex-1 flex flex-col items-center justify-center px-4">
                <div className={` w-full ${messages.length === 0
                    ? "flex flex-col items-center justify-center"
                    : "flex flex-col max-w-3xl mx-auto p-2 space-y-4 h-[calc(100vh-250px)] overflow-y-auto"
                    }`}>

                    {messages.length === 0 ? (
                        <h1 className="text-2xl md:text-3xl font-medium mb-6">
                            What's on your mind?
                        </h1>
                    ) : (
                        <ScrollArea className="h-full w-full">
                            <div className="flex flex-col gap-6 p-4">
                                {messages.map((msg, i) => (
                                    <div key={i} className="flex flex-col gap-4">

                                        {/* User message - right aligned */}
                                        <div className="flex justify-end">
                                            <div className="bg-muted rounded-xl rounded-br-none px-4 py-2 max-w-[80%] text-sm">
                                                {msg.content}
                                            </div>
                                        </div>

                                        {isPending && (
                                            <div className="flex justify-start">
                                                <div className="bg-background border rounded-xl px-4 py-2 max-w-[80%] text-sm animate-pulse">
                                                    Kavexa is thinking...
                                                </div>
                                            </div>
                                        )}

                                        {msg.aiResponse && (
                                            <div className="flex flex-col gap-2">
                                                <span className="text-xs text-muted-foreground font-medium">
                                                    Kavexa
                                                </span>
                                                <div className="bg-background border rounded-xl px-4 py-2 max-w-[80%] text-sm">
                                                    <AiTestResults summary={msg.aiResponse.summary} runId={msg.aiResponse.runId} />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <div ref={bottomRef} />
                            </div>
                        </ScrollArea>
                    )}
                </div>

                <div className="w-full max-w-2xl mx-auto pb-6">
                    <div className="border rounded-2xl shadow-sm p-4">
                        <ScrollArea className="h-25 w-full">
                            <Textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Ask Kavexa"
                                className="!border-0 !ring-0 bg-transparent dark:bg-transparent border-transparent focus-visible:border-transparent !focus-visible:border-0 focus-visible:outline-none focus-visible:ring-0 !focus-visible:ring-transparent resize-none "
                                disabled={isPending}
                            />
                        </ScrollArea>

                        <div className="flex justify-end mt-4">
                            <Button size="icon" className="rounded-full cursor-pointer" onClick={handleSend} disabled={isPending}>
                                {isPending ? <Badge size={16} /> : <ArrowUp size={16} />}
                            </Button>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}