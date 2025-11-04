'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, MessageCircle, Loader2 } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
}

export default function Chatbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [conversationStarted, setConversationStarted] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const simulateTyping = useCallback((text: string, onUpdate: (char: string) => void, onComplete: () => void, speed: number = 30) => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        onUpdate(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        onComplete();
      }
    }, speed);
    return interval;
  }, []);

  const addStreamingMessage = useCallback((message: Message, speed: number = 30) => {
    // Add message with empty content
    setMessages(prev => [...prev, { ...message, content: '', isStreaming: true }]);

    // Simulate typing
    simulateTyping(
      message.content,
      (partialContent) => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === message.id 
              ? { ...msg, content: partialContent }
              : msg
          )
        );
      },
      () => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === message.id 
              ? { ...msg, isStreaming: false }
              : msg
          )
        );

        // Handle conversation flow
        if (message.id === '1') {
          // After assistant greeting, simulate user typing in input field
          setTimeout(() => {
            const userText = 'What amount of dead stock are we expected to save';
            simulateTyping(
              userText,
              (partialContent) => {
                setInputValue(partialContent);
              },
              () => {
                // After typing is complete, "send" the message
                setTimeout(() => {
                  setInputValue(''); // Clear input
                  setMessages(prev => [...prev, {
                    id: '2',
                    role: 'user',
                    content: userText,
                    isStreaming: false
                  }]);
                  
                  // Show thinking indicator then response
                  setTimeout(() => {
                    setIsThinking(true);
                    setTimeout(() => {
                      setIsThinking(false);
                      addStreamingMessage({
                        id: '3',
                        role: 'assistant',
                        content: 'Based on our smart discounting and recommendation system, we expect to save 67% of dead stock yielding additional 1.84L savings',
                      });
                    }, 1000);
                  }, 500);
                }, 300); // Small delay before sending
              },
              50 // User typing speed
            );
          }, 1000);
        }
      },
      speed
    );
  }, [simulateTyping]);

  useEffect(() => {
    if (isOpen && !conversationStarted) {
      setConversationStarted(true);
      // Start the conversation after a short delay
      setTimeout(() => {
        addStreamingMessage({
          id: '1',
          role: 'assistant',
          content: 'Hi there, how can i help you today?',
        });
      }, 500);
    }
  }, [isOpen, conversationStarted, addStreamingMessage]);

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 z-50"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-6 right-6 w-96 h-[600px] shadow-xl flex flex-col z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="font-semibold">Assistant</h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(false)}
          className="h-8 w-8"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[80%] rounded-lg px-4 py-2 ${
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}
              >
                <p className="text-sm">
                  {message.content}
                  {message.isStreaming && (
                    <span className="inline-block w-1 h-4 ml-1 bg-current animate-pulse" />
                  )}
                </p>
              </div>
            </div>
          ))}
          
          {isThinking && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-lg px-4 py-2 flex items-center space-x-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm text-muted-foreground">Thinking...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            value={inputValue}
            className="flex-1 px-4 py-2 rounded-lg border bg-background text-sm"
            disabled
            readOnly
          />
          <Button
            size="sm"
            disabled={!inputValue}
            className="h-10"
          >
            Send
          </Button>
        </div>
      </div>
    </Card>
  );
}