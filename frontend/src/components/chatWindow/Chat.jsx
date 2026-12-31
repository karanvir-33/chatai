import "./Chat.css";
import { MyContext } from "../../MyContext";
import { useContext, useEffect, useState } from "react";
import { createChat, threadHistory, chatTitles } from "../../api/chat";
import { ScaleLoader } from "react-spinners";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

const renderMarkdown = (content) => (
  <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
    {content}
  </ReactMarkdown>
);

function Chat() {
  const {
    prompt,
    setPrompt,
    setCurrThreadId,
    currThreadId,
    newChat,
    setNewChat,
    prevChats,
    setPrevChats,
    setTitles,
  } = useContext(MyContext);

  const [loading, setLoading] = useState(false);
  const [fullReply, setFullReply] = useState("");
  const [typedReply, setTypedReply] = useState(null);

  const getReply = async () => {
    const trimmedPrompt = prompt.trim();

    if (trimmedPrompt === "") {
      return;
    }

    setFullReply("");
    setTypedReply(null);
    setLoading(true);
    setNewChat(false);

    setPrevChats((prev) => [...prev, { role: "user", content: trimmedPrompt }]);
    setPrompt("");

    const res = await createChat({ message: trimmedPrompt, currThreadId });

    if (res) {
      setFullReply(res);
      setTypedReply("");

      const latestTitles = await chatTitles();

      if (latestTitles?.length) {
        setTitles(latestTitles);

        // If this started a new thread, grab its ID from the updated titles list
        if (!currThreadId && latestTitles[0]?.threadId) {
          setCurrThreadId(latestTitles[0].threadId);
        }
      }
    }

    setLoading(false);
  };

  useEffect(() => {
    if (!currThreadId || typedReply !== null) {
      return;
    }

    const loadHistory = async () => {
      const data = await threadHistory(currThreadId);
      setPrevChats(data);
    };

    loadHistory();
  }, [currThreadId, typedReply]);

  useEffect(() => {
    if (!fullReply || typedReply === null) {
      return;
    }

    const words = fullReply.split(" ");
    const count = typedReply ? typedReply.split(" ").length : 0;

    if (count >= words.length) {
      setPrevChats((prev) => [
        ...prev,
        { role: "assistant", content: fullReply },
      ]);

      setFullReply("");
      setTypedReply(null);
      return;
    }

    const interval = setInterval(() => {
      setTypedReply(words.slice(0, count + 1).join(" "));
    }, 40);

    return () => clearInterval(interval);
  }, [fullReply, typedReply]);

  const handleEnter = (e) => {
    if (e.code !== "Enter") {
      return;
    }
    e.preventDefault();
    getReply();
  };

  return (
    <div className="container-fluid h-100 d-flex flex-column justify-content-between">
      <div className="row">
        <div className="col-12 md:col-10 d-flex flex-column mx-auto h-100">
          <div className="p-3 p-md-5 chats">
            {newChat ? (
              <h2 className="text-center mt-5">Start a New Chat!</h2>
            ) : (
              <div>
                {prevChats?.map((chat, idx) =>
                  chat.role === "user" ? (
                    <div className="userDiv" key={idx}>
                      <p className="userMsg">{chat.content}</p>
                    </div>
                  ) : (
                    <div className="aiDiv" key={idx}>
                      {renderMarkdown(chat.content)}
                    </div>
                  ),
                )}
              </div>
            )}

            {prevChats.length > 0 && typedReply !== null && typedReply !== fullReply && (
              <div className="aiDiv" key={prevChats.length}>
                {renderMarkdown(typedReply)}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12 md:col-10 d-flex justify-content-center flex-column mx-auto py-0">
          <div className="chatInput">
            <ScaleLoader
              color="white"
              className="text-center"
              loading={loading}
            />
            <div className="position-relative w-100">
              <input
                className="w-100 p-4 rounded"
                placeholder="Ask anything"
                value={prompt}
                disabled={loading}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => handleEnter(e)}
              />

              <button
                type="button"
                id="submit"
                onClick={getReply}
                disabled={loading}
              >
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>

            {!loading && (
              <div className="d-flex justify-content-between mt-3">
                <div className="d-flex align-items-center gap-3">
                  <i className="fa-solid fa-plus chatInputItem"></i>
                  <i className="fa-solid fa-left-right chatInputItem"></i>
                  <p className="m-0 chatInputItem">Tools</p>
                </div>

                <div className="d-flex justify-content-between gap-3">
                  <i className="fa-solid fa-microphone chatInputItem"></i>
                </div>
              </div>
            )}

            {!loading && (
              <p className="text-center small opacity-50">
                ChatAi can make mistakes. Check important info. See Cookie
                Preferences.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;