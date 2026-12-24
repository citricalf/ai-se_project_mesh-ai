import "./Chat.css";
import { useEffect, useState } from "react";
import { createChat, getChat, getChats, type Chat as ChatType, type Message} from "../../utils/api";

export default function Chat() {
  const [chats, setChats] = useState<ChatType[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [chatsError, setChatsError] = useState<string | null>(null);
  const [isLoadingChats, setIsLoadingChats] = useState<boolean>(true);
  const [isCreatingChat, setIsCreatingChat] = useState<boolean>(false);
  const [newChatTitle, setNewChatTitle] = useState<string>("");
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState<boolean>(false);
  const [messagesError, setMessagesError] = useState<string>("");

    useEffect(() => {
        const load = async () => {
        try {
            const res = await getChats();
            setChats(res.data || []);
        } catch {
            setChatsError("Failed to load chats.");
        } finally {
            setIsLoadingChats(false);
        }
        };

        load();
    }, []);

    const handleCreateChat = async () => {
        const title = newChatTitle.trim() || "New Chat";
        setIsCreatingChat(false);
        setNewChatTitle("");

        try {
            const res = await createChat(title);
            if (res.data) {
                setChats((prev) => [res.data!, ...prev]);
                setActiveChatId(res.data._id);
            }
        } catch {
            setChatsError("Failed to create chat.");
        }
    };

    return (
        <div className="chat">
            <aside className="chat__sidebar">
            <button
                className="chat__new-btn"
                type="button"
                onClick={() => setIsCreatingChat(true)}
            >
                + New Chat
            </button>
            {isCreatingChat && (
                <input
                    className="chat__title-input"
                    type="text"
                    placeholder="Chat name"
                    value={newChatTitle}
                    onChange={(e) => setNewChatTitle(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleCreateChat();
                        if (e.key === "Escape") {
                            setIsCreatingChat(false);
                            setNewChatTitle("");
                        }
                    }}
                    autoFocus
                />
            )}

            {isLoadingChats && <p className="chat__sidebar-message">Loading…</p>}
            {chatsError && <p className="chat__sidebar-message">{chatsError}</p>}

            <ul className="chat__list">
                {chats.map((c) => (
                    <li
                        key={c._id}
                        className={
                        c._id === activeChatId
                            ? 'chat__item chat__item_active'
                            : 'chat__item'
                        }
                        onClick={() => setActiveChatId(c._id)}
                    >
                        {c.title}
                    </li>
                ))}
            </ul>
            </aside>

            <div className="chat__main">{/* message area — coming next lesson */}</div>
        </div>
    );
}