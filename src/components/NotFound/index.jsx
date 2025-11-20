// NotFound simple page
// Place at: src/components/NotFound/index.jsx

import React, { useContext } from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'
import NxtWatchContext from '../../context/NxtWatchContext'

const Wrapper = styled.div`
  min-height: 60vh;
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:center;
  gap:12px;
  padding: 24px;
  text-align:center;
`

const Img = styled.img`
  width: 320px;
  max-width: 90%;
`

const Title = styled.h1`
  margin: 0;
`

const Sub = styled.p`
  margin: 0;
  color: #64748b;
`

export default function NotFound() {
  const { isDarkTheme } = useContext(NxtWatchContext) || {}
  const img = isDarkTheme
    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png' // same asset for now

  return (
    <Wrapper data-testid="notFound">
      <Img src={img} alt="not found" />
      <Title>Page Not Found</Title>
      <Sub>We are sorry, the page you requested could not be found.</Sub>
      <Link to="/" style={{ marginTop: 12, color: '#2563eb' }}>
        Go to Home
      </Link>
    </Wrapper>
  )
}
