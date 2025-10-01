"use client";

import type React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import useChat from "@/hooks/useChat";

export function FinanceChatbot() {
  const {
    state,
    inputValue,
    setInputValue,
    inputRef,
    messagesEndRef,
    toggleChat,
    sendMessage,
    handleKeyPress,
    formatTime,
  } = useChat();

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Bouton de toggle */}
      {!state.isOpen && (
        <Button
          onClick={toggleChat}
          size="lg"
          className="rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300 bg-primary hover:bg-primary/90"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}

      {/* Widget de chat */}
      {state.isOpen && (
        <Card className="w-80 h-96 shadow-2xl border-0 bg-card animate-in slide-in-from-bottom-2 duration-300">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-primary text-primary-foreground rounded-t-lg">
            <h3 className="font-semibold">Assistant Finance</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleChat}
              className="text-primary-foreground hover:bg-primary-foreground/20 h-8 w-8 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Zone de messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 h-64">
            {state.messages.length === 0 && (
              <div className="text-center text-muted-foreground text-sm">
                Posez une question sur la finance pour commencer
              </div>
            )}

            {state.messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex flex-col space-y-1",
                  message.type === "user" ? "items-end" : "items-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[80%] rounded-lg px-3 py-2 text-sm",
                    message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {message.content}
                  {message.sources && message.sources.length > 0 && (
                    <div className="mt-2 text-xs opacity-70">
                      Sources: {message.sources.join(", ")}
                    </div>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  {formatTime(message.timestamp)}
                </div>
              </div>
            ))}

            {/* Indicateur de frappe */}
            {state.isLoading && (
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">L&apos;assistant réfléchit...</span>
              </div>
            )}

            {/* Message d'erreur */}
            {state.error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                <p className="text-sm text-destructive mb-2">{state.error}</p>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Zone d'input */}
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Posez une question sur la finance..."
                disabled={state.isLoading}
                className="flex-1"
              />
              <Button
                onClick={sendMessage}
                disabled={!inputValue.trim() || state.isLoading}
                size="sm"
                className="px-3"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
