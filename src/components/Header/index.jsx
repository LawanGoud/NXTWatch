import React, { useContext } from "react";
import styled from "styled-components";
import { FiSun } from "react-icons/fi";
import { FaMoon } from "react-icons/fa";
import Popup from "reactjs-popup";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

import NxtWatchContext from "../../context/NxtWatchContext";

const HeaderBar = styled.header`
  width: 100%;
  background: ${props => (props.$themeMode === "dark" ? "#212121" : "#ffffff")};
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 0 rgba(0,0,0,0.06);
`;

const Logo = styled.img`
  width: 150px;
  cursor: pointer;
`;

const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const IconButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const ProfileImg = styled.img`
  width: 34px;
  height: 34px;
  border-radius: 50%;
`;

const LogoutButton = styled.button`
  padding: 8px 12px;
  border-radius: 6px;
  border: 1px solid #2563eb;
  background: transparent;
  color: ${props => (props.$themeMode === "dark" ? "#fff" : "#2563eb")};
  cursor: pointer;
`;

const Header = () => {
  const { isDarkTheme, toggleTheme } = useContext(NxtWatchContext);
  const navigate = useNavigate();

  const onConfirmLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login", { replace: true });
  };

  const themeMode = isDarkTheme ? "dark" : "light";

  return (
    <HeaderBar $themeMode={themeMode} data-testid="header">
      <Logo
        src={
          isDarkTheme
            ? "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png"
            : "https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
        }
        alt="website logo"
        onClick={() => navigate("/")}
      />

      <RightGroup>
        <IconButton data-testid="theme" aria-label="toggle theme" onClick={toggleTheme}>
          {isDarkTheme ? <FiSun size={20} color="#ffffff" /> : <FaMoon size={20} color="#000000" />}
        </IconButton>

        <ProfileImg
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
          alt="profile"
        />

        <Popup
          modal
          trigger={<LogoutButton $themeMode={themeMode}>Logout</LogoutButton>}
          contentStyle={{
            borderRadius: "8px",
            padding: "18px",
            width: "90%",
            maxWidth: "320px",
            textAlign: "center",
          }}
        >
          {close => (
            <div>
              <p>Are you sure you want to logout?</p>
              <div style={{ marginTop: 12, display: "flex", gap: 8, justifyContent: "center" }}>
                <button
                  onClick={() => close()}
                  style={{
                    padding: "8px 12px",
                    borderRadius: 6,
                    border: "1px solid #444",
                    background: "transparent",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>

                <button
                  onClick={() => {
                    close();
                    onConfirmLogout();
                  }}
                  style={{
                    padding: "8px 12px",
                    borderRadius: 6,
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Confirm
                </button>
              </div>
            </div>
          )}
        </Popup>
      </RightGroup>
    </HeaderBar>
  );
};

export default Header;
