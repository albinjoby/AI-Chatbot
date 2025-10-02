import { cn } from '@/lib/utils';

interface ChatMessageProps {
   message: string;
   isUser: boolean;
   timestamp: Date;
}

export function ChatMessage({ message, isUser, timestamp }: ChatMessageProps) {
   return (
      <div
         className={cn(
            'flex w-full mb-4 px-2',
            isUser ? 'justify-end' : 'justify-start'
         )}
      >
         <div
            className={cn(
               'max-w-[85%] min-w-0 rounded-lg px-4 py-2 text-sm overflow-hidden',
               isUser ? 'bg-primary text-primary-foreground' : 'bg-muted'
            )}
         >
            <p className="whitespace-pre-wrap break-words word-break overflow-wrap-anywhere">
               {message}
            </p>
            <p className="text-xs opacity-70 mt-1 flex-shrink-0">
               {timestamp.toLocaleTimeString()}
            </p>
         </div>
      </div>
   );
}
