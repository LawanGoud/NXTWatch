// src/components/SavedVideos/index.jsx
import React, { useContext } from "react"
import styled from "styled-components"
import { Link } from "react-router-dom"

import NxtWatchContext from "../../context/NxtWatchContext"
import VideoCard from "../VideoCard"

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 24px;
`

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const Title = styled.h1`
  font-size: 22px;
  margin: 0;
`

const NoSaved = styled.div`
  text-align: center;
  padding: 24px;
`

const NoSavedImg = styled.img`
  width: 60%;
  max-width: 360px;
  margin-bottom: 16px;
`

const VideosList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
`

const BackButton = styled.button`
  background: transparent;
  border: 1px solid ${p => (p.$themeMode === "dark" ? "#fff" : "#0f172a")};
  color: ${p => (p.$themeMode === "dark" ? "#fff" : "#0f172a")};
  padding: 8px 10px;
  border-radius: 6px;
  cursor: pointer;
`

const RemoveButton = styled.button`
  background: transparent;
  border: 1px solid #ff0b37;
  color: #ff0b37;
  padding: 8px 10px;
  border-radius: 6px;
  cursor: pointer;
`

export default function SavedVideosPage() {
  const {
    isDarkTheme,
    savedVideos = [],
    removeVideoFromSaved,
  } = useContext(NxtWatchContext)

  const $themeMode = isDarkTheme ? "dark" : "light"

  const onRemove = id => {
    if (typeof removeVideoFromSaved === "function") {
      removeVideoFromSaved(id)
    }
  }

  if (!savedVideos || savedVideos.length === 0) {
    return (
      <Page data-testid="savedVideos">
        <NoSaved>
          <NoSavedImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
            alt="no saved videos"
          />
          <h2>No saved videos found</h2>
          <p>You can save your favourite videos while watching them</p>
          <Link to="/">
            <BackButton $themeMode={$themeMode}>Back to Home</BackButton>
          </Link>
        </NoSaved>
      </Page>
    )
  }

  return (
    <Page data-testid="savedVideos">
      <TitleRow>
        <Title>Saved Videos</Title>
        <Link to="/">
          <BackButton $themeMode={$themeMode}>Back to Home</BackButton>
        </Link>
      </TitleRow>

      <VideosList>
        {savedVideos.map(item => {
          // Defensive mapping: accept several saved shapes
          const video = {
            id: item.id,
            thumbnailUrl:
              item.thumbnailUrl ||
              item.thumbnail_url ||
              item.thumbnail ||
              (item.channel && item.channel.thumbnail) ||
              "",
            title: item.title || item.name || "",
            channelName:
              item.channelName || item.channel_name || item.channel?.name || "",
            viewCount: item.viewCount || item.view_count || item.views || "",
            channelProfileUrl:
              item.channelProfileUrl ||
              item.channel_profile_url ||
              item.channel?.profileUrl ||
              item.channel?.profile_image_url ||
              item.channel?.profile_image ||
              "",
            channel: item.channel || undefined,
          }

          return (
            <li key={item.id}>
              <VideoCard video={video} $themeMode={$themeMode} />
              <div style={{ marginTop: 8, textAlign: "right" }}>
                <RemoveButton onClick={() => onRemove(item.id)}>
                  Remove
                </RemoveButton>
              </div>
            </li>
          )
        })}
      </VideosList>
    </Page>
  )
}
