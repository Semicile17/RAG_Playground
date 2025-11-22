"use client";

import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { 
  AlertCircle, 
  Upload, 
  Send, 
  Loader2, 
  FileText, 
  Bot, 
  User,
  Download,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";
import ReactMarkdown from 'react-markdown';

export default function ChatPage() {
    const [pdfId, setPdfId] = useState<string | null>(null);
    const [messages, setMessages] = useState<
        { role: "user" | "assistant"; text: string; id: string }[]
    >([]);
    const [question, setQuestion] = useState("");
    const [uploading, setUploading] = useState(false);
    const [thinking, setThinking] = useState(false);
    const [fileError, setFileError] = useState<string | null>(null);
    const [globalError, setGlobalError] = useState<string | null>(null);
    const [uploadSuccess, setUploadSuccess] = useState(false);
    const [fileName, setFileName] = useState<string>("");
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        if (scrollAreaRef.current) {
            const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]");
            if (scrollContainer) {
                scrollContainer.scrollTop = scrollContainer.scrollHeight;
            }
        }
    }, [messages, thinking]);

    // Clear errors when user starts typing
    useEffect(() => {
        if (globalError && question) {
            setGlobalError(null);
        }
    }, [question, globalError]);

    const showError = (message: string) => {
        setGlobalError(message);
        setTimeout(() => setGlobalError(null), 5000);
    };

    const showFileError = (message: string) => {
        setFileError(message);
        setTimeout(() => setFileError(null), 5000);
    };

    // Converts PDF to base64
    function fileToBase64(file: File): Promise<string> {
        return new Promise((resolve, reject) => {
            if (file.size > 5 * 1024 * 1024) {
                reject(new Error("File size must be less than 5MB"));
                return;
            }

            if (file.type !== "application/pdf") {
                reject(new Error("Please upload a PDF file"));
                return;
            }

            const reader = new FileReader();
            reader.onload = () => {
                const result = reader.result as string;
                resolve(result.split(",")[1]);
            };
            reader.onerror = () => reject(new Error("Failed to read file"));
            reader.readAsDataURL(file);
        });
    }

    // Upload PDF → Call n8n ingestion webhook
    async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setFileError(null);
        setUploadSuccess(false);
        setMessages([]);
        setPdfId(null);
        setFileName(file.name);

        try {
            const base64 = await fileToBase64(file);
            const uniqueId = crypto.randomUUID();

            const payload = {
                pdf_file: base64,
                pdf_name: uniqueId,
            };

            const webhook = process.env.NEXT_PUBLIC_N8N_PDF_UPLOAD_WEBHOOK_URL || "";
            if (!webhook) {
                throw new Error("Upload endpoint not configured");
            }

            const res = await axios.post(webhook, payload, {
                headers: {
                    "Authorization": `Bearer${process.env.NEXT_PUBLIC_N8N_API_KEY ?? ""}`,
                    "Content-Type": "application/json",
                },
                timeout: 30000,
            });

            const id = res.data.pdf_id || uniqueId;
            setPdfId(id);
            setUploadSuccess(true);
            
            // Add welcome message
            setMessages([{
                id: crypto.randomUUID(),
                role: "assistant",
                text: "Hello! I've loaded your PDF. Ask me anything about its content!"
            }]);

        } catch (err: any) {
            console.error("Upload error:", err);
            const errorMessage = err.response?.data?.message || 
                               err.message || 
                               "Upload failed. Please try again.";
            showFileError(errorMessage);
            
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        } finally {
            setUploading(false);
        }
    }

    // Send chat message to n8n chat workflow
    async function sendQuestion() {
        if (!question.trim() || !pdfId) return;

        const userMessage = { 
            id: crypto.randomUUID(), 
            role: "user" as const, 
            text: question 
        };
        setMessages((prev) => [...prev, userMessage]);
        setThinking(true);
        setQuestion("");

        try {
            const webhook = process.env.NEXT_PUBLIC_N8N_GET_RESPONSE_WEBHOOK_URL || "";
            if (!webhook) {
                throw new Error("Chat endpoint not configured");
            }

            const res = await axios.post(webhook, {
                question,
                pdf_id: pdfId,
            }, {
                headers: {
                    "Authorization": `Bearer${process.env.NEXT_PUBLIC_N8N_API_KEY ?? ""}`,
                    "Content-Type": "application/json",
                },
                timeout: 30000,
            });

            const answer = res.data?.output?.bot_answer ||
                          res.data?.bot_answer ||
                          "I couldn't find a response from the n8n agent.";

            const botMessage = { 
                id: crypto.randomUUID(), 
                role: "assistant" as const, 
                text: answer 
            };
            setMessages((prev) => [...prev, botMessage]);
            
        } catch (err: any) {
            console.error("Chat error:", err);
            const errorMessage = err.response?.data?.message || 
                               err.message || 
                               "Unable to get response. Please try again.";
            
            const errorMessageObj = { 
                id: crypto.randomUUID(), 
                role: "assistant" as const, 
                text: `Sorry, I encountered an error: ${errorMessage}` 
            };
            setMessages((prev) => [...prev, errorMessageObj]);
        } finally {
            setThinking(false);
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendQuestion();
        }
    };

    const resetChat = () => {
        setPdfId(null);
        setMessages([]);
        setUploadSuccess(false);
        setFileName("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50/30 py-8">
            <div className="max-w-4xl mx-auto px-4 space-y-6">
                {/* Header */}
                <div className="text-center space-y-3">
                    <div className="flex items-center justify-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <FileText className="h-6 w-6 text-primary" />
                        </div>
                        <h1 className="text-4xl font-bold bg-linear-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                            PDF Chat Assistant
                        </h1>
                    </div>
                    <p className="text-muted-foreground text-lg">
                        Upload a PDF and have intelligent conversations about its content
                    </p>
                </div>

                {/* Global Error Alert */}
                {globalError && (
                    <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-4">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{globalError}</AlertDescription>
                    </Alert>
                )}

                {/* Upload Card */}
                <Card className={cn(
                    "transition-all duration-300 border-2 border-dashed hover:border-primary/50",
                    uploading && "opacity-60",
                    uploadSuccess && "border-green-200 bg-green-50/50"
                )}>
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-lg">
                                <Upload className="h-5 w-5" />
                                Upload PDF Document
                            </div>
                            {pdfId && (
                                <Badge variant="secondary" className="flex items-center gap-1">
                                    <CheckCircle2 className="h-3 w-3" />
                                    Ready
                                </Badge>
                            )}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex gap-3">
                            <div className="flex-1 space-y-2">
                                <Input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="application/pdf"
                                    disabled={uploading}
                                    onChange={handleFileUpload}
                                    className="cursor-pointer"
                                />
                                <p className="text-xs text-muted-foreground">
                                    Supported: PDF files up to 5MB
                                </p>
                            </div>
                            {pdfId && (
                                <Button variant="outline" onClick={resetChat} disabled={uploading}>
                                    New Chat
                                </Button>
                            )}
                        </div>
                        
                        <div className="space-y-2">
                            {uploading && (
                                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border">
                                    <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-blue-900">Processing PDF...</p>
                                        <p className="text-xs text-blue-700">Analyzing document content</p>
                                    </div>
                                </div>
                            )}
                            
                            {uploadSuccess && fileName && (
                                <Alert className="bg-green-50 border-green-200 animate-in fade-in">
                                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                                    <AlertDescription className="text-green-800">
                                        <span className="font-medium">{fileName}</span> uploaded successfully! 
                                        You can now ask questions about the document.
                                    </AlertDescription>
                                </Alert>
                            )}
                            
                            {fileError && (
                                <Alert variant="destructive" className="animate-in fade-in">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>{fileError}</AlertDescription>
                                </Alert>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Chat Interface */}
                {pdfId ? (
                    <Card className="animate-in fade-in slide-in-from-bottom-4 shadow-lg">
                        <CardHeader className="border-b bg-white/50">
                            <CardTitle className="flex items-center gap-2">
                                <Bot className="h-5 w-5 text-primary" />
                                Document Chat
                                <Badge variant="outline" className="ml-2 font-normal">
                                    {fileName}
                                </Badge>
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="p-0">
                            <ScrollArea 
                                ref={scrollAreaRef}
                                className="h-[500px] w-full p-6 bg-linear-to-b from-white to-slate-50/50"
                            >
                                <div className="space-y-6 max-w-4xl mx-auto">
                                    {messages.map((message, index) => (
                                        <div
                                            key={message.id}
                                            className={cn(
                                                "flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
                                                message.role === "user" ? "justify-end" : "justify-start"
                                            )}
                                        >
                                            {message.role === "assistant" && (
                                                <div className="shrink-0 w-8 h-8 rounded-full bg-linear-to-br from-primary to-blue-600 flex items-center justify-center shadow-sm">
                                                    <Bot className="h-4 w-4 text-white" />
                                                </div>
                                            )}
                                            
                                            <div
                                                className={cn(
                                                    "max-w-[85%] space-y-2 animate-in fade-in duration-300",
                                                    message.role === "user"
                                                        ? "order-first"
                                                        : "order-last"
                                                )}
                                            >
                                                <div
                                                    className={cn(
                                                        "rounded-2xl px-4 py-3 shadow-sm",
                                                        message.role === "user"
                                                            ? "bg-linear-to-r from-primary to-blue-600 text-white rounded-br-md"
                                                            : "bg-white border border-gray-200 rounded-bl-md"
                                                    )}
                                                >
                                                    {message.role === "assistant" ? (
                                                        <div className="prose prose-sm max-w-none">
                                                            <ReactMarkdown
                                                                components={{
                                                                    h1: ({node, ...props}) => <h1 className="text-lg font-bold mt-4 mb-2" {...props} />,
                                                                    h2: ({node, ...props}) => <h2 className="text-md font-semibold mt-3 mb-2" {...props} />,
                                                                    h3: ({node, ...props}) => <h3 className="text-sm font-semibold mt-2 mb-1" {...props} />,
                                                                    p: ({node, ...props}) => <p className="mb-2 leading-relaxed" {...props} />,
                                                                    ul: ({node, ...props}) => <ul className="list-disc list-inside space-y-1 mb-2" {...props} />,
                                                                    ol: ({node, ...props}) => <ol className="list-decimal list-inside space-y-1 mb-2" {...props} />,
                                                                    li: ({node, ...props}) => <li className="leading-relaxed" {...props} />,
                                                                    code: ({node, ...props}) => (
                                                                        <code className="bg-gray-100 rounded px-1 py-0.5 text-sm font-mono" {...props} />
                                                                    ),
                                                                    pre: ({node, ...props}) => (
                                                                        <pre className="bg-gray-100 rounded-lg p-3 text-sm overflow-x-auto my-2 font-mono" {...props} />
                                                                    ),
                                                                }}
                                                            >
                                                                {message.text}
                                                            </ReactMarkdown>
                                                        </div>
                                                    ) : (
                                                        <div className="whitespace-pre-wrap wrap-break-word">
                                                            {message.text}
                                                        </div>
                                                    )}
                                                </div>
                                                <p className={cn(
                                                    "text-xs opacity-70 px-1",
                                                    message.role === "user" ? "text-right" : "text-left"
                                                )}>
                                                    {message.role === "user" ? "You" : "Assistant"}
                                                </p>
                                            </div>

                                            {message.role === "user" && (
                                                <div className="shrink-0 w-8 h-8 rounded-full bg-linear-to-br from-gray-400 to-gray-600 flex items-center justify-center shadow-sm">
                                                    <User className="h-4 w-4 text-white" />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    
                                    {thinking && (
                                        <div className="flex gap-4 animate-in fade-in">
                                            <div className="shrink-0 w-8 h-8 rounded-full bg-linear-to-br from-primary to-blue-600 flex items-center justify-center shadow-sm">
                                                <Bot className="h-4 w-4 text-white" />
                                            </div>
                                            <div className="max-w-[85%] space-y-2">
                                                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                                                    <div className="flex items-center gap-3 text-gray-600">
                                                        <Loader2 className="h-4 w-4 animate-spin" />
                                                        <span className="font-medium">Analyzing document...</span>
                                                    </div>
                                                </div>
                                                <p className="text-xs opacity-70 px-1">Assistant</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </ScrollArea>

                            {/* Input Area */}
                            <div className="border-t bg-white p-6">
                                <div className="max-w-4xl mx-auto space-y-3">
                                    <div className="flex gap-3">
                                        <Input
                                            placeholder="Ask a question about your PDF document..."
                                            value={question}
                                            onChange={(e) => setQuestion(e.target.value)}
                                            onKeyPress={handleKeyPress}
                                            disabled={thinking}
                                            className="flex-1 border-2 focus:border-primary transition-colors"
                                        />
                                        <Button 
                                            onClick={sendQuestion} 
                                            disabled={thinking || !question.trim()}
                                            size="icon"
                                            className="shrink-0 bg-linear-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 shadow-sm"
                                        >
                                            {thinking ? (
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                            ) : (
                                                <Send className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </div>
                                    
                                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                                        <div className="flex items-center gap-4">
                                            <span>Press Enter to send</span>
                                            <span>•</span>
                                            <span className="font-mono">PDF: {pdfId.slice(0, 8)}...</span>
                                        </div>
                                        <span>Markdown supported</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="text-center py-16 border-dashed animate-in fade-in bg-white/50">
                        <CardContent className="space-y-4">
                            <div className="w-16 h-16 mx-auto bg-linear-to-br from-slate-200 to-slate-300 rounded-2xl flex items-center justify-center">
                                <FileText className="h-8 w-8 text-slate-500" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-semibold text-lg">No PDF Uploaded</h3>
                                <p className="text-muted-foreground max-w-sm mx-auto">
                                    Upload a PDF document to start asking questions and exploring its content with AI assistance.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}