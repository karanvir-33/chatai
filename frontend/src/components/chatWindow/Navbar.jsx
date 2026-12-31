import { useContext, useState } from "react";
import { MyContext } from "../../MyContext";
import { logout } from "../../api/auth";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const dropdownItems = [
  { iconClass: "fa-solid fa-circle-plus", label: "Upgrade plan", action: "upgrade" },
  { iconClass: "fa-solid fa-gear", label: "Settings", action: "settings" },
  { iconClass: "fa-solid fa-life-ring", label: "Help", action: "help" },
  { iconClass: "fa-solid fa-right-from-bracket", label: "Logout", action: "logout" },
];

function Navbar() {
  const { isSidebarOpen, setIsSidebarOpen, username } = useContext(MyContext);
  const [isDropDwnOpen, setIsDropDwnOpen] = useState(false);

  const user = username.slice(0, 2).toUpperCase();

  const navigate = useNavigate();

  const handleUserIcon = () => {
    setIsDropDwnOpen((prev) => !prev);
  };

  const handleLogout = async () => {
    const success = await logout();

    if (success) {
      handleUserIcon();

      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1000);
    }
  };

  const handleSidebar = (e) => {
    e.stopPropagation();
    setIsSidebarOpen((prev) => !prev);
  };

  const handleDropdownAction = (action) => {
    if (action === "logout") {
      handleLogout();
    }
  };

  return (
    <>
      <div className="container-fluid position-relative">
        <div className="row">
          <div className="col-12 d-flex justify-content-between py-5">
            <div className="d-flex align-items-center gap-2 navbarItem">
              {!isSidebarOpen && (
                <span className="d-block md:d-none">
                  <i className="fa-solid fa-bars" onClick={handleSidebar}></i>
                </span>
              )}
              <p className="m-0">ChatAi</p>
              <i className="fa-solid fa-angle-down"></i>
            </div>
            <div className="d-flex align-items-center gap-3">
              <i className="fa-solid fa-upload navbarItem"></i>
              <p className="m-0 navbarItem">Share</p>
              <i className="fa-solid fa-ellipsis navbarItem"></i>
              <span
                className="m-0 rounded-pill p-2 bg-primary navbarItem"
                onClick={handleUserIcon}
                style={{ cursor: "pointer" }}
              >
                {user}
              </span>
            </div>
          </div>
        </div>

        {isDropDwnOpen && (
          <div className="position-absolute end-0 top-100 mt-1 me-3 col-7 md:col-2 d-flex flex-column p-3 fs-sm navbarDropdown">
            {dropdownItems.map((item) => (
              <div
                key={item.label}
                className="navbarDropdownItem"
                onClick={() => handleDropdownAction(item.action)}
              >
                <i className={item.iconClass}></i> {item.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Navbar;