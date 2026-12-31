import { useContext } from "react";
import { MyContext } from "../../MyContext";
import Navbar from "./Navbar";
import Chat from "./Chat";

function ChatWindowPage() {
  const { isSidebarOpen } = useContext(MyContext);

  return (
    <>
      <div
        className={`vh-100 overflow-hidden ${
          isSidebarOpen ? "d-none md:d-flex md:col-10 md:flex-column" : "d-flex col-12 md:col-10 flex-column mx-auto"
        }`}
      >
        <Navbar />
        <Chat />
      </div>
    </>
  );
}

export default ChatWindowPage;