
"use client";

import {
  ArrowLeft,
  Check,
  CheckCheck,
  CheckCircle2,
  Clock3,
  ImageIcon,
  Loader2,
  MessageCircle,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  markCustomerSupportMessagesReadAction,
  reopenSupportConversationAction,
  resolveSupportConversationAction,
  sendAdminSupportMessageAction,
} from "@/server/actions/admin-support";

type Message = {
  id: string;
  senderId: string;
  senderRole: "USER" | "ADMIN";
  body: string | null;
  imageUrl: string | null;
  imagePublicId: string | null;
  readAt: Date | null;
  createdAt: Date;
};

type Conversation = {
  id: string;
  subject: string | null;
  status: "OPEN" | "RESOLVED";
  resolvedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;

  user: {
    id: string;
    email: string;
    customerId: string | null;
    fullName: string;
  };

  messages: Message[];
};

interface AdminSupportInboxProps {
  conversations: Conversation[];
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));
}

function formatConversationDate(date: Date) {
  const value = new Date(date);
  const now = new Date();

  const isToday =
    value.toDateString() === now.toDateString();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  const isYesterday =
    value.toDateString() === yesterday.toDateString();

  if (isToday) return formatTime(value);
  if (isYesterday) return "Yesterday";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(value);
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function getLastMessage(conversation: Conversation) {
  return conversation.messages[
    conversation.messages.length - 1
  ];
}

export function AdminSupportInbox({
  conversations,
}: AdminSupportInboxProps) {
  const [selectedId, setSelectedId] =
    useState<string | null>(
      conversations[0]?.id ?? null
    );

  const [message, setMessage] = useState("");
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [filter, setFilter] = useState<"ALL" | "OPEN" | "RESOLVED">("ALL");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const selected = useMemo(
    () =>
      conversations.find(
        (conversation) =>
          conversation.id === selectedId
      ) ?? null,
    [conversations, selectedId]
  );

  const filteredConversations = useMemo(() => {
    return conversations.filter((conversation) => {
      const matchesSearch = [
        conversation.user.fullName,
        conversation.user.email,
        conversation.subject ?? "",
        conversation.user.customerId ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "ALL" ||
        conversation.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [conversations, search, filter]);

  const unreadCount = conversations.reduce(
    (total, conversation) =>
      total +
      conversation.messages.filter(
        (item) =>
          item.senderRole === "USER" &&
          !item.readAt
      ).length,
    0
  );

  useEffect(() => {
    if (!selected) return;

    const hasUnread = selected.messages.some(
      (item) =>
        item.senderRole === "USER" &&
        !item.readAt
    );

    if (hasUnread) {
      void markCustomerSupportMessagesReadAction(
        selected.id
      );
    }
  }, [selected]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [selected?.id, selected?.messages.length]);

  async function sendReply() {
    if (!selected || !message.trim() || working) {
      return;
    }

    const currentMessage = message.trim();

    setWorking(true);
    setError(null);

    const result =
      await sendAdminSupportMessageAction(
        selected.id,
        currentMessage
      );

    if (!result.success) {
      setError(
        result.error ?? "Unable to send message."
      );
      setWorking(false);
      return;
    }

    setMessage("");
    window.location.reload();
  }

  async function resolveConversation() {
    if (!selected || working) return;

    setWorking(true);
    setError(null);

    const result =
      await resolveSupportConversationAction(
        selected.id
      );

    if (!result.success) {
      setError(
        result.error ?? "Unable to resolve conversation."
      );
      setWorking(false);
      return;
    }

    window.location.reload();
  }

  async function reopenConversation() {
    if (!selected || working) return;

    setWorking(true);
    setError(null);

    const result =
      await reopenSupportConversationAction(
        selected.id
      );

    if (!result.success) {
      setError(
        result.error ?? "Unable to reopen conversation."
      );
      setWorking(false);
      return;
    }

    window.location.reload();
  }

  function handleSelect(id: string) {
    setSelectedId(id);
    setShowMobileChat(true);
    setError(null);
    setMessage("");
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      void sendReply();
    }
  }

  if (conversations.length === 0) {
    return (
      <div className="flex min-h-[550px] flex-col items-center justify-center bg-white px-6 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e7f5f3] text-[#087e8b]">
          <MessageCircle size={36} />
        </div>

        <h2 className="mt-6 text-xl font-bold text-[#183b43]">
          Your inbox is empty
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-6 text-[#89999c]">
          Customer support conversations will appear here
          when customers send you a message.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100dvh-190px)] min-h-[580px] max-h-[850px] overflow-hidden bg-white">

      {/* LEFT SIDEBAR */}

      <aside
        className={`flex w-full shrink-0 flex-col border-r border-[#e8eeee] bg-white lg:w-[360px] xl:w-[390px] ${showMobileChat ? "hidden lg:flex" : "flex"
          }`}
      >
        {/* Sidebar header */}

        <div className="flex h-[68px] shrink-0 items-center justify-between bg-[#087e8b] px-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
              <HeadphonesFallback />
            </div>

            <div>
              <h2 className="text-sm font-bold">
                Customer support
              </h2>
              <p className="text-[11px] text-white/75">
                Secure messaging inbox
              </p>
            </div>
          </div>

          <div className="flex h-9 items-center gap-2 rounded-full bg-white/15 px-3">
            <span className="h-2 w-2 rounded-full bg-[#8ef0bd]" />
            <span className="text-xs font-semibold">
              {unreadCount} unread
            </span>
          </div>
        </div>

        {/* Search */}

        <div className="shrink-0 bg-[#f7f9fa] px-4 py-3">
          <div className="flex h-10 items-center gap-3 rounded-xl bg-[#edf1f2] px-4 transition focus-within:bg-white focus-within:ring-1 focus-within:ring-[#087e8b]/30">
            <Search
              size={17}
              className="shrink-0 text-[#839395]"
            />

            <input
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search conversations"
              className="w-full bg-transparent text-sm text-[#29434a] outline-none placeholder:text-[#99a7a9]"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                type="button"
                aria-label="Clear search"
              >
                <X size={15} className="text-[#849395]" />
              </button>
            )}
          </div>
        </div>

        {/* Filters */}

        <div className="flex shrink-0 items-center gap-2 overflow-x-auto border-b border-[#edf0f0] px-4 py-3">
          {([
            ["ALL", "All"],
            ["OPEN", "Open"],
            ["RESOLVED", "Resolved"],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${filter === value
                  ? "bg-[#dff2ef] text-[#087e8b]"
                  : "bg-[#f4f6f6] text-[#849294] hover:bg-[#edf2f2]"
                }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Conversation list */}

        <div className="min-h-0 flex-1 overflow-y-auto">
          {filteredConversations.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <Search
                size={25}
                className="mx-auto text-[#b4c0c0]"
              />
              <p className="mt-3 text-sm font-semibold text-[#53676a]">
                No conversations found
              </p>
              <p className="mt-1 text-xs text-[#9ba8a9]">
                Try another search.
              </p>
            </div>
          ) : (
            filteredConversations.map((conversation) => {
              const active =
                selectedId === conversation.id;

              const lastMessage =
                getLastMessage(conversation);

              const unread =
                conversation.messages.filter(
                  (item) =>
                    item.senderRole === "USER" &&
                    !item.readAt
                ).length;

              return (
                <button
                  key={conversation.id}
                  type="button"
                  onClick={() =>
                    handleSelect(conversation.id)
                  }
                  className={`flex w-full items-center gap-3 border-b border-[#f0f2f2] px-4 py-4 text-left transition ${active
                      ? "bg-[#eef7f6]"
                      : "bg-white hover:bg-[#f8faf9]"
                    }`}
                >
                  {/* Avatar */}

                  <div className="relative shrink-0">
                    <div className="flex h-[49px] w-[49px] items-center justify-center rounded-full bg-[#e2f0ed] text-sm font-bold text-[#087e8b]">
                      {getInitials(
                        conversation.user.fullName
                      )}
                    </div>

                    {conversation.status === "OPEN" && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#22a879]" />
                    )}
                  </div>

                  {/* Preview */}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`truncate text-sm ${unread
                          ? "font-bold text-[#243b3f]"
                          : "font-semibold text-[#455b5e]"
                        }`}>
                        {conversation.user.fullName}
                      </p>

                      {lastMessage && (
                        <span className={`shrink-0 text-[10px] ${unread
                            ? "font-bold text-[#087e8b]"
                            : "text-[#a1adae]"
                          }`}>
                          {formatConversationDate(
                            lastMessage.createdAt
                          )}
                        </span>
                      )}
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-xs text-[#91a0a1]">
                          {lastMessage?.senderRole === "ADMIN"
                            ? "You: "
                            : ""}
                          {lastMessage?.body?.trim()
                            ? lastMessage.body
                            : lastMessage?.imageUrl
                              ? "Photo attachment"
                              : conversation.subject || "No messages yet"}
                        </p>
                      </div>

                      {unread > 0 && (
                        <span className="flex h-[19px] min-w-[19px] shrink-0 items-center justify-center rounded-full bg-[#087e8b] px-1.5 text-[10px] font-bold text-white">
                          {unread > 99 ? "99+" : unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Sidebar footer */}

        <div className="flex shrink-0 items-center gap-2 border-t border-[#edf0f0] bg-[#fafcfc] px-5 py-3">
          <ShieldCheck size={14} className="text-[#087e8b]" />
          <span className="text-[10px] font-medium text-[#98a5a6]">
            Secure customer communications
          </span>
        </div>
      </aside>

      {/* RIGHT CHAT PANEL */}

      <section
        className={`min-w-0 flex-1 flex-col bg-[#efeae2] ${showMobileChat ? "flex" : "hidden lg:flex"
          }`}
      >
        {selected ? (
          <>
            {/* Chat header */}

            <header className="z-10 flex h-[68px] shrink-0 items-center justify-between border-b border-[#e6ebeb] bg-white px-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setShowMobileChat(false)
                  }
                  className="mr-1 rounded-full p-2 text-[#718487] hover:bg-[#f0f4f3] lg:hidden"
                  aria-label="Back to conversations"
                >
                  <ArrowLeft size={20} />
                </button>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e2f0ed] text-sm font-bold text-[#087e8b]">
                  {getInitials(
                    selected.user.fullName
                  )}
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold text-[#294247]">
                    {selected.user.fullName}
                  </h2>

                  <p className="mt-0.5 truncate text-[11px] text-[#8a999a]">
                    {selected.user.email}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className={`hidden rounded-full px-3 py-1.5 text-[10px] font-bold sm:inline-flex ${selected.status === "OPEN"
                    ? "bg-[#e7f6ef] text-[#21875e]"
                    : "bg-[#f0f2f2] text-[#778889]"
                  }`}>
                  {selected.status}
                </span>

                {selected.status === "OPEN" ? (
                  <button
                    type="button"
                    disabled={working}
                    onClick={resolveConversation}
                    title="Resolve conversation"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5ebeb] text-[#718487] transition hover:border-[#b8e5d2] hover:bg-[#eff9f4] hover:text-[#16835f] disabled:opacity-50"
                  >
                    <CheckCircle2 size={17} />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={working}
                    onClick={reopenConversation}
                    title="Reopen conversation"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5ebeb] text-[#087e8b] transition hover:bg-[#edf7f6] disabled:opacity-50"
                  >
                    <RotateCcw size={17} />
                  </button>
                )}
              </div>
            </header>

            {/* Chat subject */}

            <div className="flex shrink-0 justify-center px-4 pt-4">
              <div className="max-w-[90%] rounded-lg border border-[#e6e3db] bg-[#faf6eb] px-4 py-2 text-center shadow-sm">
                <p className="text-[11px] font-medium text-[#8a8273]">
                  {selected.subject || "Customer support"}
                </p>
              </div>
            </div>

            {/* Messages */}

            <div
              className="min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-6 sm:py-7"
              style={{
                backgroundColor: "#efeae2",
                backgroundImage:
                  "radial-gradient(rgba(150,140,120,0.10) 0.7px, transparent 0.7px)",
                backgroundSize: "18px 18px",
              }}
            >
              <div className="mx-auto flex max-w-[850px] flex-col gap-3">
                {selected.messages.length === 0 ? (
                  <div className="py-20 text-center">
                    <MessageCircle
                      size={35}
                      className="mx-auto text-[#b2aaa0]"
                    />
                    <p className="mt-3 text-sm text-[#827a70]">
                      No messages in this conversation yet.
                    </p>
                  </div>
                ) : (
                  selected.messages.map((item) => {
                    const isAdmin =
                      item.senderRole === "ADMIN";

                    return (
                      <div
                        key={item.id}
                        className={`flex ${isAdmin
                            ? "justify-end"
                            : "justify-start"
                          }`}
                      >
                        <div className={`max-w-[88%] sm:max-w-[75%] ${isAdmin
                            ? "rounded-xl rounded-tr-[3px] bg-[#d9f5d4]"
                            : "rounded-xl rounded-tl-[3px] bg-white"
                          } overflow-hidden shadow-[0_1px_1px_rgba(0,0,0,0.08)]`}>
                          {item.imageUrl && (
                            <a
                              href={item.imageUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block p-1"
                            >
                              <img
                                src={item.imageUrl}
                                alt="Support attachment"
                                className="max-h-[320px] w-full rounded-lg object-contain"
                              />
                            </a>
                          )}

                          {item.body?.trim() && (
                            <p className="whitespace-pre-wrap break-words px-3 pb-1 pt-2 text-[13px] leading-[1.65] text-[#354749]">
                              {item.body}
                            </p>
                          )}

                          {!item.imageUrl &&
                            !item.body?.trim() && (
                              <p className="px-3 py-2 text-xs italic text-[#8c9999]">
                                Empty message
                              </p>
                            )}

                          <div className="flex items-center justify-end gap-1 px-2.5 pb-1.5 pt-0.5">
                            <span className="text-[9px] text-[#899794]">
                              {formatTime(
                                item.createdAt
                              )}
                            </span>

                            {isAdmin && (
                              item.readAt ? (
                                <CheckCheck
                                  size={14}
                                  className="text-[#2797b5]"
                                />
                              ) : (
                                <Check
                                  size={13}
                                  className="text-[#899794]"
                                />
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Composer */}

            <footer className="shrink-0 border-t border-[#e6eaea] bg-[#f7f9f8] px-3 py-3 sm:px-5">
              {error && (
                <div className="mx-auto mb-3 flex max-w-[850px] items-center justify-between rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                  <button
                    type="button"
                    onClick={() => setError(null)}
                  >
                    <X size={15} />
                  </button>
                </div>
              )}

              {selected.status === "OPEN" ? (
                <div className="mx-auto flex max-w-[850px] items-end gap-2 sm:gap-3">
                  <div className="flex min-h-[46px] flex-1 items-end rounded-2xl border border-[#e5eaea] bg-white px-4 py-2 shadow-sm transition focus-within:border-[#9bc9c4] focus-within:ring-2 focus-within:ring-[#087e8b]/10">
                    <textarea
                      ref={textareaRef}
                      value={message}
                      onChange={(event) =>
                        setMessage(
                          event.target.value
                        )
                      }
                      onKeyDown={handleKeyDown}
                      maxLength={2000}
                      rows={1}
                      placeholder="Type a message..."
                      className="max-h-[120px] min-h-[28px] w-full resize-none bg-transparent py-1 text-[13px] leading-6 text-[#294247] outline-none placeholder:text-[#9ca9a9]"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={
                      working ||
                      !message.trim()
                    }
                    onClick={sendReply}
                    aria-label="Send message"
                    className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#087e8b] text-white shadow-md shadow-[#087e8b]/15 transition hover:bg-[#066d78] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {working ? (
                      <Loader2
                        size={19}
                        className="animate-spin"
                      />
                    ) : (
                      <Send
                        size={19}
                        className="translate-x-[-1px]"
                      />
                    )}
                  </button>
                </div>
              ) : (
                <div className="mx-auto flex max-w-[850px] flex-col items-center gap-3 py-2">
                  <p className="text-xs text-[#8b9999]">
                    This conversation has been resolved.
                  </p>

                  <button
                    type="button"
                    disabled={working}
                    onClick={reopenConversation}
                    className="inline-flex items-center gap-2 rounded-full bg-[#087e8b] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#066d78] disabled:opacity-50"
                  >
                    {working ? (
                      <Loader2
                        size={15}
                        className="animate-spin"
                      />
                    ) : (
                      <RotateCcw size={15} />
                    )}
                    Reopen conversation
                  </button>
                </div>
              )}

              {selected.status === "OPEN" && (
                <p className="mt-2 text-center text-[9px] text-[#a1adac]">
                  Press Enter to send · Shift + Enter for a new line
                </p>
              )}
            </footer>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center bg-[#f5f8f7] px-6 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#e2f1ee] text-[#087e8b]">
              <MessageCircle size={42} />
            </div>

            <h2 className="mt-6 text-xl font-semibold text-[#294247]">
              Customer messages
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#8b9b9c]">
              Select a conversation from the sidebar to
              start viewing and responding to messages.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs text-[#9aa9a9]">
              <ShieldCheck size={15} />
              Secure support workspace
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function HeadphonesFallback() {
  return <MessageCircle size={20} />;
}
