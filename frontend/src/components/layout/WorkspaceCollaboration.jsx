
import { useEffect, useRef, useState } from "react";

import api from "../../services/api";
import socket from "../../services/socket";

function WorkspaceCollaboration() {
  const [activities, setActivities] = useState([]);
  const [messages, setMessages] = useState([]);

  const [message, setMessage] = useState("");
  const [connected, setConnected] = useState(socket.connected);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const chatEndRef = useRef(null);

  // Format date and time
  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  };

  // Fetch previous activities and messages
  useEffect(() => {
    const fetchWorkspaceData = async () => {
      try {
        setLoading(true);
        setError("");

        const [activityResponse, messageResponse] =
          await Promise.all([
            api.get("/workspace/activity"),
            api.get("/workspace/messages")
          ]);

        setActivities(
          activityResponse.data.data || []
        );

        setMessages(
          messageResponse.data.data || []
        );

      } catch (err) {
        console.error(
          "Workspace data error:",
          err.response?.data || err.message
        );

        setError(
          err.response?.data?.message ||
          "Unable to load workspace data. Please login again if your session has expired."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchWorkspaceData();
  }, []);

  // Socket.IO connection and live events
  useEffect(() => {

    const handleConnect = () => {
      setConnected(true);

      console.log(
        "Workspace Socket Connected:",
        socket.id
      );
    };

    const handleDisconnect = () => {
      setConnected(false);
    };

    const handleConnectError = (err) => {
      setConnected(false);

      console.error(
        "Workspace Socket Error:",
        err.message
      );
    };

    // Receive new activity
    const handleNewActivity = (activity) => {
      setActivities((previous) => {
        const exists = previous.some(
          (item) => item._id === activity._id
        );

        if (exists) return previous;

        return [activity, ...previous].slice(0, 50);
      });
    };

    // Receive new chat message
    const handleNewMessage = (newMessage) => {
      setMessages((previous) => {
        const exists = previous.some(
          (item) => item._id === newMessage._id
        );

        if (exists) return previous;

        return [...previous, newMessage].slice(-50);
      });
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleConnectError);

    socket.on("activity:new", handleNewActivity);
    socket.on("chat:new-message", handleNewMessage);

    // Connect if not already connected
    if (!socket.connected) {
      socket.connect();
    } else {
      setConnected(true);
    }

    // Remove listeners when component unmounts
    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleConnectError);

      socket.off("activity:new", handleNewActivity);
      socket.off("chat:new-message", handleNewMessage);
    };

  }, []);

  // Automatically scroll chat to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages]);

  // Send chat message
  const handleSendMessage = (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || sending) return;

    if (!socket.connected) {
      setError("Socket is disconnected. Please reconnect.");
      return;
    }

    setSending(true);
    setError("");

    socket.emit(
      "chat:send",
      { message: trimmedMessage },
      (response) => {
        setSending(false);

        if (response?.success) {
          setMessage("");
        } else {
          setError(
            response?.message || "Unable to send message"
          );
        }
      }
    );
  };

  return (
    <div className="mt-6 space-y-6">

      {/* Workspace Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Workspace Collaboration
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Live activity and team communication
          </p>
        </div>

        {/* Connection Status */}
        <div
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
            connected
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              connected ? "bg-green-500" : "bg-red-500"
            }`}
          />

          {connected ? "Connected" : "Disconnected"}
        </div>

      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* ACTIVITY FEED */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

          <div className="mb-5 flex items-center justify-between">

            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                Live Activity Feed
              </h3>

              <p className="text-sm text-gray-500">
                Recent workspace actions
              </p>
            </div>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              {activities.length} Activities
            </span>

          </div>

          <div className="max-h-96 space-y-4 overflow-y-auto">

            {loading ? (
              <p className="py-8 text-center text-gray-500">
                Loading activities...
              </p>
            ) : activities.length === 0 ? (
              <p className="py-8 text-center text-gray-500">
                No workspace activities yet.
              </p>
            ) : (

              activities.map((activity) => (
                <div
                  key={activity._id}
                  className="flex gap-3 border-b border-gray-100 pb-4"
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                    {activity.actorName?.charAt(0)?.toUpperCase() || "U"}
                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap items-center gap-2">

                      <p className="font-semibold text-gray-800">
                        {activity.actorName}
                      </p>

                      <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-600">
                        {activity.actorRole}
                      </span>

                    </div>

                    <p className="mt-1 break-words text-sm text-gray-600">
                      {activity.description}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {formatDate(activity.createdAt)}
                    </p>

                  </div>

                </div>
              ))

            )}

          </div>
        </div>

        {/* WORKSPACE CHAT */}
        <div className="flex min-h-[480px] flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

          <div className="mb-4 border-b border-gray-100 pb-4">

            <h3 className="text-lg font-semibold text-gray-800">
              Workspace Chat
            </h3>

            <p className="text-sm text-gray-500">
              Communicate with your workspace members
            </p>

          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto">

            {messages.length === 0 ? (
              <p className="py-8 text-center text-gray-400">
                No messages yet. Start a conversation!
              </p>
            ) : (

              messages.map((chat) => (
                <div
                  key={chat._id}
                  className="rounded-lg bg-gray-50 p-3"
                >

                  <div className="flex flex-wrap items-center justify-between gap-2">

                    <p className="text-sm font-semibold text-gray-800">
                      {chat.senderName}
                    </p>

                    <span className="text-xs text-gray-400">
                      {formatDate(chat.createdAt)}
                    </span>

                  </div>

                  <p className="mt-2 break-words text-sm text-gray-700">
                    {chat.message}
                  </p>

                  <span className="mt-2 inline-block rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">
                    {chat.senderRole}
                  </span>

                </div>
              ))

            )}

            <div ref={chatEndRef} />

          </div>

          {/* Message Input */}
          <form
            onSubmit={handleSendMessage}
            className="mt-4 flex gap-2 border-t border-gray-100 pt-4"
          >

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              maxLength={1000}
              disabled={!connected || sending}
              className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
            />

            <button
              type="submit"
              disabled={
                !connected ||
                sending ||
                !message.trim()
              }
              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {sending ? "Sending..." : "Send"}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

// IMPORTANT: Default export for Dashboard.jsx
export default WorkspaceCollaboration;
