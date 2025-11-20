import React, { useContext } from "react";
import { Outlet } from "react-router-dom";
import styled from "styled-components";
import NxtWatchContext from "../../context/NxtWatchContext";
import Header from "../Header";
import Sidebar from "../Sidebar";

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${props =>
    props.$themeMode === "dark" ? "#0f0f0f" : "#f9f9f9"};
  color: ${props => (props.$themeMode === "dark" ? "#f9f9f9" : "#181818")};
  transition: background-color 180ms ease, color 180ms ease;
`;

const LayoutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px;

  @media (min-width: 768px) {
    grid-template-columns: 220px 1fr;
    align-items: start;
  }
`;

const MainContent = styled.main`
  width: 100%;
`;

const Layout = () => {
  const { isDarkTheme } = useContext(NxtWatchContext);
  const themeMode = isDarkTheme ? "dark" : "light";

  return (
    <PageWrapper $themeMode={themeMode}>
      <Header />
      <LayoutGrid>
        <Sidebar />
        <MainContent>
          <Outlet />
        </MainContent>
      </LayoutGrid>
    </PageWrapper>
  );
};

export default Layout;
