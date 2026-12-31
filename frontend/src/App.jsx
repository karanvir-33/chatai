import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import Login from "./components/loginWindow/Login";
import Signup from "./components/loginWindow/Signup";
import Sidebar from "./components/sidebar/Sidebar.jsx";
import ChatWindowPage from "./components/chatWindow/ChatWindowPage.jsx";
import { MyContext } from "./MyContext";
import { checksession } from "./api/auth";
import "./App.css";
import NotFound from "./components/NotFound";

function AuthGate() {
  const [status, setStatus] = useState("checking"); // "checking" | "authorized" | "unauthorized"
  const [username, setUserName] = useState("");

  const [prompt, setPrompt] = useState("");
  const [currThreadId, setCurrThreadId] = useState(null);
  const [titles, setTitles] = useState([]);

  const [prevChats, setPrevChats] = useState([]);
  const [newChat, setNewChat] = useState(true);
  const [threadDeleted, setThreadDeleted] = useState(0);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleUnauthorized = () => {
    setStatus("unauthorized");
  };

  useEffect(() => {
    checksession()
      .then((username) => {
        if (username) {
          setUserName(username);
          setStatus("authorized");
        } else {
          handleUnauthorized();
        }
      })
      .catch(handleUnauthorized);
  }, []);

  if (status === "unauthorized") {
    return <Navigate to="/login" replace />;
  }

  if (status !== "authorized") {
    return (
      <div className="vh-100 d-flex align-items-center justify-content-center screenSurface">
        <p className="p-4 m-0">Checking session...</p>
      </div>
    );
  }

  const providerValues = {
    prompt,
    setPrompt,
    currThreadId,
    setCurrThreadId,
    titles,
    setTitles,
    prevChats,
    setPrevChats,
    newChat,
    setNewChat,
    threadDeleted,
    setThreadDeleted,
    isSidebarOpen,
    setIsSidebarOpen,
    username,
  };

  return (
    <div className="container-fluid app vh-100">
      <MyContext.Provider value={providerValues}>
        <div className="row">
          <Sidebar />
          <ChatWindowPage />
        </div>
      </MyContext.Provider>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Toaster
        theme="dark"
        richColors
        position="top-center"
        closeButton
        visibleToasts={1}
        toastOptions={{ duration: 2000 }}
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<AuthGate />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
