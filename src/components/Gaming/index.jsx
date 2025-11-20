// src/components/Gaming/index.jsx
import React, { useEffect, useState, useContext } from "react"
import styled from "styled-components"
import Cookies from "js-cookie"
import { ThreeDots } from "react-loader-spinner"
import NxtWatchContext from "../../context/NxtWatchContext"
import VideoCard from "../VideoCard"

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const TitleBar = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-radius: 6px;
  background: ${p => (p.$themeMode === "dark" ? "#1f2937" : "#f1f5f9")};
`

const Title = styled.h2`
  margin: 0;
  font-size: 20px;
  color: ${p => (p.$themeMode === "dark" ? "#fff" : "#0f172a")};
`

const VideosGrid = styled.ul`
  list-style: none;
  padding: 0;
  margin: 16px 0 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
`

const LoaderContainer = styled.div`
  text-align: center;
`

const ErrorBox = styled.div`
  text-align: center;
  padding: 20px;
`

export default function Gaming() {
  const { isDarkTheme } = useContext(NxtWatchContext)
  const themeMode = isDarkTheme ? "dark" : "light"

  const [status, setStatus] = useState("idle") // idle | loading | success | failure
  const [videos, setVideos] = useState([])

  useEffect(() => {
    fetchGaming()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchGaming = async () => {
    setStatus("loading")
    const jwtToken = Cookies.get("jwt_token")
    const url = `/apis/videos/gaming`
    const options = {
      method: "GET",
      headers: { Authorization: `Bearer ${jwtToken}` },
    }
    try {
      const res = await fetch(url, options)
      if (!res.ok) {
        setStatus("failure")
        return
      }
      const data = await res.json()
      const cleaned = data.videos.map(v => ({
        id: v.id,
        title: v.title,
        thumbnailUrl: v.thumbnail_url,
        viewCount: v.view_count,
      }))
      setVideos(cleaned)
      setStatus("success")
    } catch (e) {
      setStatus("failure")
    }
  }

  return (
    <Page data-testid="gaming">
      <TitleBar $themeMode={themeMode}>
        <Title $themeMode={themeMode}>Gaming</Title>
      </TitleBar>

      {status === "loading" && (
        <>
          <LoaderContainer className="loader-container" data-testid="loader">
            <ThreeDots
              height="50"
              width="50"
              color={isDarkTheme ? "#ffffff" : "#000000"}
              visible={true}
            />
          </LoaderContainer>

          {/* lightweight skeleton placeholders while loading */}
          <VideosGrid>
            {Array.from({ length: 6 }).map((_, i) => (
              <li key={i}>
                <div
                  style={{
                    height: 160,
                    background: isDarkTheme ? "#111" : "#f3f6fb",
                    borderRadius: 8,
                  }}
                />
              </li>
            ))}
          </VideosGrid>
        </>
      )}

      {status === "failure" && (
        <ErrorBox>
          <img
            src={
              isDarkTheme
                ? "https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png"
                : "https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
            }
            alt="failure view"
            style={{ width: "60%", maxWidth: 360 }}
          />
          <h3>Oops! Something Went Wrong</h3>
          <p>We are having some trouble to complete your request. Please try again</p>
          <button onClick={fetchGaming}>Retry</button>
        </ErrorBox>
      )}

      {status === "success" && (
        <VideosGrid>
          {videos.map(v => (
            <li key={v.id}>
              <VideoCard video={v} $themeMode={themeMode} />
            </li>
          ))}
        </VideosGrid>
      )}
    </Page>
  )
}
