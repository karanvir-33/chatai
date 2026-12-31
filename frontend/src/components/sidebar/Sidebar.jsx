import { useContext, useEffect } from "react";
import { chatTitles, deleteThread } from "../../api/chat";
import "./Sidebar.css";
import { MyContext } from "../../MyContext";

const navSections = [
  {
    listClass: "list-unstyled gap-2",
    items: [
      {
        iconClass: "fa-regular fa-pen-to-square",
        text: "New chat",
        action: "newChat",
      },
      {
        iconClass: "fa-solid fa-magnifying-glass",
        text: "Search chats",
      },
      {
        iconClass: "fa-regular fa-folder",
        text: "Library",
      },
    ],
  },
  {
    listClass: "list-unstyled",
    items: [
      {
        iconClass: "fa-regular fa-circle-play",
        text: "Sora",
      },
      {
        iconClass: "fa-solid fa-table-cells-large",
        text: "GPTs",
      },
      {
        iconClass: "fa-solid fa-flask",
        text: "SciSpace",
      },
    ],
  },
];

function Sidebar() {
  const {
    titles,
    setTitles,
    threadDeleted,
    setThreadDeleted,
    currThreadId,
    setCurrThreadId,
    newChat,
    setNewChat,
    setPrevChats,
    isSidebarOpen,
    setIsSidebarOpen,
  } = useContext(MyContext);

  useEffect(() => {
    async function loadTitles() {
      const res = await chatTitles();
      setTitles(res);
    }

    loadTitles();
  }, [threadDeleted, newChat]);

  const resetChat = () => {
    setNewChat(true);
    setCurrThreadId(null);
    setPrevChats([]);
  };

  const handleNewChat = () => {
    resetChat();
  };

  const handleThread = (threadId) => {
    setCurrThreadId(threadId);
    setNewChat(false);
  };

  const handleSidebar = (e) => {
    e.stopPropagation();
    setIsSidebarOpen((prev) => !prev);
  };

  const handleDelete = async (threadId) => {
    let success = await deleteThread(threadId);
    if (success) {
      setThreadDeleted((prev) => prev + 1);
      resetChat();
    }
  };

  return (
    <>
      <section
        className={`vh-100 overflow-hidden sidebar ${
          isSidebarOpen
            ? "d-block col-6 md:col-2"
            : "d-none md:d-block md:col-2"
        }`}
      >
        <div className="row sidebarMenu p-3 mt-2">
          <div className="col-12 d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center p-3 topbar">
              <img src="/logo.svg" alt="Logo" className="sidebarLogo" />
              <i
                className="fa-solid fa-bars sidebarToggleIcon"
                onClick={handleSidebar}
              ></i>
            </div>

            <div className="min-h-0 overflow-auto my-3 lg:my-5">
              {navSections.map((section, sectionIdx) => (
                <div className="d-flex flex-column p-2 lg:p-3" key={sectionIdx}>
                  <ul className={section.listClass}>
                    {section.items.map((item, idx) => (
                      <li
                        className="d-flex align-items-center gap-3 mt-1 p-1"
                        key={idx}
                        onClick={
                          item.action === "newChat" ? handleNewChat : undefined
                        }
                      >
                        <i className={item.iconClass}></i>
                        <p className="mb-0">{item.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="d-flex flex-column gap-3 p-2 lg:p-3">
                <p className="mb-0 opacity-50">Chats</p>
                <ul className="list-unstyled">
                  {titles.map((item) => {
                    return (
                      <li
                        key={item.threadId}
                        className={`mt-2 fs-sm d-flex justify-content-between align-items-center ${item.threadId === currThreadId ? "highlighted" : ""}`}
                      >
                        <p
                          className="m-0 ps-3"
                          onClick={() => handleThread(item.threadId)}
                        >
                          {item.title}
                        </p>
                        <i
                          className="fa-solid fa-trash-can deleteIcon flex-shrink-0"
                          onClick={() => handleDelete(item.threadId)}
                        ></i>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="d-flex align-items-center gap-2 p-2 lg:p-3 upgradeRow">
            <i className="fa-solid fa-circle-plus"></i>
            <div>
              <p className="m-0">Upgrade plan</p>
              <p className="m-0 small">More access to the best models</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Sidebar;
