import React from 'react'
import { NavLink } from 'react-router-dom'
import styled from 'styled-components'

const SidebarContainer = styled.aside`
  width: 220px;
  padding: 16px;
  background: transparent;
  display: none;

  @media (min-width: 768px) {
    display: block;
  }
`

const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const NavItem = styled.li``

const StyledLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  color: ${props => (props.active === 'true' ? '#2563eb' : '#475569')};
  text-decoration: none;
  font-weight: 600;

  &.active {
    color: #2563eb;
    background-color: ${props => (props.themeMode === 'dark' ? '#1f2937' : '#eef2ff')};
  }
`

const IconBox = styled.span`
  width: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`

export default function Sidebar() {
  return (
    <SidebarContainer>
      <NavList>
        <NavItem>
          <StyledLink to="/" end>
            <IconBox>🏠</IconBox>
            Home
          </StyledLink>
        </NavItem>

        <NavItem>
          <StyledLink to="/trending">
            <IconBox>🔥</IconBox>
            Trending
          </StyledLink>
        </NavItem>

        <NavItem>
          <StyledLink to="/gaming">
            <IconBox>🎮</IconBox>
            Gaming
          </StyledLink>
        </NavItem>

        <NavItem>
          <StyledLink to="/saved-videos">
            <IconBox>💾</IconBox>
            Saved Videos
          </StyledLink>
        </NavItem>
      </NavList>
    </SidebarContainer>
  )
}
