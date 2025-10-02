import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Button } from './ui/button';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { ThemeToggle } from './ThemeToggle';
import { useChat } from '../hooks/useChat';
import { Trash2, MessageCircle } from 'lucide-react';

export function Chat() {
   const { messages, isLoading, sendMessage, clearChat } = useChat();
   const scrollAreaRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      if (scrollAreaRef.current) {
         scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
      }
   }, [messages]);

   return (
      <Card className="w-full max-w-4xl mx-auto h-[600px] flex flex-col">
         <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div className="flex items-center gap-2">
               <MessageCircle className="h-5 w-5" />
               <CardTitle>AI Chat Assistant</CardTitle>
            </div>
            <div className="flex items-center gap-2">
               {messages.length > 0 && (
                  <Button
                     variant="outline"
                     size="sm"
                     onClick={clearChat}
                     className="flex items-center gap-2"
                  >
                     <Trash2 className="h-4 w-4" />
                     Clear Chat
                  </Button>
               )}
               <ThemeToggle />
            </div>
         </CardHeader>

         <CardContent className="flex-1 flex flex-col p-0 min-h-0">
            <ScrollArea className="flex-1 min-h-0" ref={scrollAreaRef}>
               {messages.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-muted-foreground px-4">
                     <div className="text-center">
                        <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Start a conversation with the AI assistant</p>
                        <p className="text-sm mt-2">Ask me anything!</p>
                     </div>
                  </div>
               ) : (
                  <div className="py-4 min-w-0">
                     {messages.map((message) => (
                        <ChatMessage
                           key={message.id}
                           message={message.text}
                           isUser={message.isUser}
                           timestamp={message.timestamp}
                        />
                     ))}
                     {isLoading && (
                        <div className="flex justify-start mb-4 px-2">
                           <div className="bg-muted rounded-lg px-4 py-2 max-w-[85%]">
                              <div className="flex items-center gap-2">
                                 <div className="flex gap-1">
                                    <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                    <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                    <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                                 </div>
                                 <span className="text-sm text-muted-foreground">
                                    AI is typing...
                                 </span>
                              </div>
                           </div>
                        </div>
                     )}
                  </div>
               )}
            </ScrollArea>

            <ChatInput onSendMessage={sendMessage} disabled={isLoading} />
         </CardContent>
      </Card>
   );
}
