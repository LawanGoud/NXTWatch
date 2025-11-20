// src/components/VideoItemDetails/index.jsx
import React, { useEffect, useState, useContext } from "react"
import { useParams } from "react-router-dom"
import styled from "styled-components"
import { ThreeDots } from "react-loader-spinner"
import ReactPlayer from "react-player"

import api from "../../config/api"
import NxtWatchContext from "../../context/NxtWatchContext"

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 24px;
`

const LoaderContainer = styled.div`
  text-align: center;
`

const ErrorBox = styled.div`
  text-align: center;
  padding: 24px;
  color: #ff0b37;
`

const PlayerWrapper = styled.div`
  max-width: 900px;
  width: 100%;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
`

const Title = styled.h2`
  margin-top: 8px;
  margin-bottom: 8px;
  color: ${p => (p.$themeMode === "dark" ? "#f1f5f9" : "#0f172a")};
`

const MetaRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`

const LeftMeta = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`

const ChannelImg = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
`

const ChannelInfo = styled.div`
  display: flex;
  flex-direction: column;
`

const ChannelName = styled.h4`
  margin: 0;
  color: ${p => (p.$themeMode === "dark" ? "#f1f5f9" : "#0f172a")};
`

const Subscribers = styled.p`
  margin: 0;
  font-size: 13px;
  color: ${p => (p.$themeMode === "dark" ? "#94a3b8" : "#475569")};
`

const ViewsAndDate = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${p => (p.$themeMode === "dark" ? "#cbd5e1" : "#475569")};
`

const Actions = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`

const ActionButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 6px;
  color: ${props => (props.$active ? "#2563eb" : "#64748b")};
  outline: none;

  &:hover {
    background: ${props =>
      props.$themeMode === "dark" ? "rgba(255,255,255,0.03)" : "rgba(3,102,214,0.04)"};
  }
`

const Description = styled.p`
  color: ${p => (p.$themeMode === "dark" ? "#cbd5e1" : "#475569")};
  line-height: 1.6;
`

export default function VideoItemDetails() {
  const { id } = useParams()
  const { isDarkTheme, savedVideos = [], addVideoToSaved, removeVideoFromSaved } =
    useContext(NxtWatchContext)
  const $themeMode = isDarkTheme ? "dark" : "light"

  const [status, setStatus] = useState("loading") // loading | success | failure
  const [video, setVideo] = useState(null)

  const [liked, setLiked] = useState(false)
  const [disliked, setDisliked] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const fetchVideo = async () => {
      setStatus("loading")
      try {
        const data = await api.get(`/videos/${id}`)
        const v = data.video_details || data
        if (!v) {
          setVideo(null)
          setStatus("success")
          return
        }

        const cleaned = {
          id: v.id,
          title: v.title,
          videoUrl: v.video_url,
          thumbnailUrl: v.thumbnail_url,
          description: v.description,
          publishedAt: v.published_at,
          viewCount: v.view_count,
          channel: {
            name: v.channel?.name,
            profileUrl: v.channel?.profile_image_url,
            subscribers: v.channel?.subscriber_count,
          },
        }

        setVideo(cleaned)
        setStatus("success")
        setLiked(false)
        setDisliked(false)
      } catch (err) {
        setStatus("failure")
      }
    }

    fetchVideo()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  useEffect(() => {
    const exists = Array.isArray(savedVideos) ? savedVideos.some(v => v && v.id === id) : false
    setSaved(Boolean(exists))
  }, [savedVideos, id])

  const onLike = () => {
    setLiked(prev => !prev)
    if (disliked) setDisliked(false)
  }

  const onDislike = () => {
    setDisliked(prev => !prev)
    if (liked) setLiked(false)
  }

  const onToggleSave = () => {
    if (!video) return
    if (saved) {
      if (typeof removeVideoFromSaved === "function") removeVideoFromSaved(video.id)
      setSaved(false)
    } else {
      const videoToSave = {
        id: video.id,
        title: video.title,
        thumbnailUrl: video.thumbnailUrl || "",
        channelName: video.channel?.name || "",
        viewCount: video.viewCount || 0,
      }
      if (typeof addVideoToSaved === "function") addVideoToSaved(videoToSave)
      setSaved(true)
    }
  }

  if (status === "loading")
    return (
      <LoaderContainer className="loader-container" data-testid="loader">
        <ThreeDots height="50" width="50" color={isDarkTheme ? "#ffffff" : "#000000"} visible />
      </LoaderContainer>
    )

  if (status === "failure")
    return (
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
        <h3>Oops! Something went wrong</h3>
        <button onClick={() => window.location.reload()}>Retry</button>
      </ErrorBox>
    )

  if (!video) {
    return (
      <Page data-testid="videoItemDetails">
        <h2 style={{ marginTop: 0 }}>No video data available</h2>
        <p>The API returned no video details.</p>
      </Page>
    )
  }

  return (
    <Page data-testid="videoItemDetails">
      <PlayerWrapper>
        {video.videoUrl ? (
          <ReactPlayer url={video.videoUrl} controls width="100%" height="500px" />
        ) : (
          <div style={{ padding: 24, color: isDarkTheme ? "#fff" : "#111" }}>
            Video unavailable for playback.
            {video.videoUrl ? (
              <div style={{ marginTop: 8 }}>
                <a href={video.videoUrl} target="_blank" rel="noreferrer">
                  Open on external site
                </a>
              </div>
            ) : null}
          </div>
        )}
      </PlayerWrapper>

      <Title $themeMode={$themeMode}>{video.title}</Title>

      <ViewsAndDate $themeMode={$themeMode}>
        {video.viewCount} views • {video.publishedAt}
      </ViewsAndDate>

      <MetaRow>
        <LeftMeta>
          <ChannelImg src={video.channel.profileUrl} alt="channel logo" />
          <ChannelInfo>
            <ChannelName $themeMode={$themeMode}>{video.channel.name}</ChannelName>
            <Subscribers $themeMode={$themeMode}>
              {video.channel.subscribers} subscribers
            </Subscribers>
          </ChannelInfo>
        </LeftMeta>

        <Actions>
          <ActionButton onClick={onLike} $active={liked} $themeMode={$themeMode} aria-pressed={liked}>
            👍 Like
          </ActionButton>

          <ActionButton onClick={onDislike} $active={disliked} $themeMode={$themeMode} aria-pressed={disliked}>
            👎 Dislike
          </ActionButton>

          <ActionButton onClick={onToggleSave} $active={saved} $themeMode={$themeMode} aria-pressed={saved}>
            {saved ? "💾 Saved" : "💾 Save"}
          </ActionButton>
        </Actions>
      </MetaRow>

      <Description $themeMode={$themeMode}>{video.description}</Description>
    </Page>
  )
}
