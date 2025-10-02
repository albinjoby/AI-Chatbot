import { useState, useCallback } from 'react';

export interface Message {
   id: string;
   text: string;
   isUser: boolean;
   timestamp: Date;
}

export function useChat() {
   const [messages, setMessages] = useState<Message[]>([]);
   const [isLoading, setIsLoading] = useState(false);
   const [conversationId] = useState(() => crypto.randomUUID());

   const sendMessage = useCallback(
      async (text: string) => {
         const userMessage: Message = {
            id: crypto.randomUUID(),
            text,
            isUser: true,
            timestamp: new Date(),
         };

         setMessages((prev) => [...prev, userMessage]);
         setIsLoading(true);

         try {
            const response = await fetch('/api/chat', {
               method: 'POST',
               headers: {
                  'Content-Type': 'application/json',
               },
               body: JSON.stringify({
                  prompt: text,
                  conversationId,
               }),
            });

            if (!response.ok) {
               throw new Error('Failed to send message');
            }

            const data = await response.json();

            const aiMessage: Message = {
               id: crypto.randomUUID(),
               text: data.message,
               isUser: false,
               timestamp: new Date(),
            };

            setMessages((prev) => [...prev, aiMessage]);
         } catch (error) {
            console.error('Error sending message:', error);
            const errorMessage: Message = {
               id: crypto.randomUUID(),
               text: 'Sorry, I encountered an error. Please try again.',
               isUser: false,
               timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
         } finally {
            setIsLoading(false);
         }
      },
      [conversationId]
   );

   const clearChat = useCallback(() => {
      setMessages([]);
   }, []);

   return {
      messages,
      isLoading,
      sendMessage,
      clearChat,
   };
}
