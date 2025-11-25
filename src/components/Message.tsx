import type { Message as MessageType } from '../types/chat';

interface MessageProps {
  message: MessageType;
}

export function Message({ message }: MessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-3xl rounded-lg px-4 py-3 ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-gray-100 text-gray-900 border border-gray-200'
        }`}
      >
        <div className="whitespace-pre-wrap break-words">{message.content}</div>

        {!isUser && message.citations && message.citations.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-300">
            <div className="text-xs font-semibold text-gray-600 mb-1">Citations:</div>
            <ul className="text-xs text-gray-600 space-y-1">
              {message.citations.map((citation, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-1">•</span>
                  <span>{citation}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {!isUser && message.analysisType && (
          <div className="mt-2 flex items-center gap-2 text-xs">
            <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded">
              {message.analysisType}
            </span>
            {message.confidence && (
              <span className="px-2 py-0.5 bg-green-100 text-green-800 rounded">
                {message.confidence} confidence
              </span>
            )}
          </div>
        )}

        {!isUser && message.disclaimer && (
          <div className="mt-3 pt-3 border-t border-gray-300">
            <div className="text-xs text-gray-500 italic">{message.disclaimer}</div>
          </div>
        )}

        <div className="mt-1 text-xs opacity-60">
          {message.timestamp.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
}
