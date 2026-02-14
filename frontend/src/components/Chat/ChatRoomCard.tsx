import { ChatRoom } from "@/interfaces/allInterface";
import { formatMessageTime, getImage } from "@/lib/utils";
import { useChatStore } from "@/stores/useChatStore";
import Image from "next/image";
import { TypingIndicator } from "./TypingIndicator";

export function ChatRoomCard({
  chat,
  us,
  isSelected,
  isTyping,
  onClick,
}: {
  chat: ChatRoom;
  us: string;
  isSelected: boolean;
  isTyping?: boolean;
  onClick: () => void;
}) {
  const lastMessage =
    chat.messages && chat.messages.length > 0 ? chat.messages[0] : null;
  
  // Check if the chat member is online
  const isOnline = useChatStore((state) => state.onlineUsers.has(chat.members._id));

  return (
    <div
      onClick={onClick}
      className={`p-4 border-b border-base-300 cursor-pointer transition-colors hover:bg-base-200 ${
        isSelected ? "!bg-base-300 border-l-4 border-primary" : "border-l-4 border-transparent"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="relative w-12 h-12 flex-shrink-0">
          <div className="w-full h-full rounded-full overflow-hidden relative">
            {chat.members.image ? (
              <Image
                src={getImage(chat.members.image)}
                alt={chat.members.fullName}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-primary flex items-center justify-center text-primary-content font-semibold text-lg">
                {chat.members.fullName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          {/* Online indicator - Positioned relative to the wrapper, above the image */}

            <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 ${isOnline ? "bg-green-500" : "bg-gray-500"} border-2 border-base-100 rounded-full z-10`} />

        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-base-content truncate">
              {chat.members.fullName}
            </h3>
            {lastMessage && (
              <span className="text-xs text-base-content/60 ml-2 flex-shrink-0">
                {formatMessageTime(lastMessage.createdAt)}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            {isTyping ? (
              <TypingIndicator
                label={`${chat.members.fullName} is typing`}
                containerClassName="text-base-content/60"
              />
            ) : lastMessage ? (
              <p
                className={`text-sm truncate ${
                  lastMessage.isRead || lastMessage.sender == us || chat.unreadCount <= 0
                    ? "text-base-content/60"
                    : "text-base-content font-semibold"
                }`}
              >
                {lastMessage.sender == us
                  ? "You: "
                  : `${chat.members.fullName}: `}
                {lastMessage.message}
              </p>
            ) : (
              <p className="text-sm text-base-content/40 italic">
                No messages yet
              </p>
            )}

            {chat.unreadCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-primary-content bg-primary rounded-full flex-shrink-0">
                {chat.unreadCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
