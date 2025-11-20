// src/components/VideoItemDetails/index.jsx
import React, { useEffect, useState, useContext } from "react"
import { useParams } from "react-router-dom"
import styled from "styled-components"
import Cookies from "js-cookie"
import { ThreeDots } from "react-loader-spinner"
import ReactPlayer from "react-player"
import { formatDistanceToNow } from "date-fns"

import NxtWatchContext from "../../context/NxtWatchContext"

/* --- Styled --- */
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
  object-fit: cover;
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
      props.$themeMode === "dark"
        ? "rgba(255,255,255,0.03)"
        : "rgba(3,102,214,0.04)"};
  }
`

const Description = styled.p`
  color: ${p => (p.$themeMode === "dark" ? "#cbd5e1" : "#475569")};
  line-height: 1.6;
`

/* --- Component --- */
export default function VideoItemDetails() {
  const { id } = useParams()
  const ctx = useContext(NxtWatchContext) || {}
  const { isDarkTheme, savedVideos = [], addVideoToSaved, removeVideoFromSaved } = ctx
  const $themeMode = isDarkTheme ? "dark" : "light"

  const [status, setStatus] = useState("loading") // loading | success | failure
  const [video, setVideo] = useState(null)

  const [liked, setLiked] = useState(false)
  const [disliked, setDisliked] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchVideo() {
      setStatus("loading")
      const jwtToken = Cookies.get("jwt_token")
      try {
        const res = await fetch(`/apis/videos/${id}`, {
          method: "GET",
          headers: { Authorization: `Bearer ${jwtToken}` },
          signal: controller.signal,
        })
        if (!res.ok) {
          setStatus("failure")
          return
        }
        const json = await res.json()
        // Direct mapping to the API shape (no defensive fallbacks)
        const d = json.video_details
        const mapped = {
          id: d.id,
          title: d.title,
          video_url: d.video_url,
          thumbnail_url: d.thumbnail_url,
          description: d.description,
          published_at: d.published_at,
          view_count: d.view_count,
          channel: d.channel, // channel has { name, profile_image_url, subscriber_count }
        }
        setVideo(mapped)
        setStatus("success")
        setLiked(false)
        setDisliked(false)
      } catch (err) {
        if (err.name === "AbortError") return
        setStatus("failure")
      }
    }

    fetchVideo()
    return () => controller.abort()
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
        thumbnailUrl: video.thumbnail_url,
        channelName: video.channel?.name,
        viewCount: video.view_count,
      }
      if (typeof addVideoToSaved === "function") addVideoToSaved(videoToSave)
      setSaved(true)
    }
  }

  if (status === "loading")
    return (
      <LoaderContainer className="loader-container" data-testid="loader">
        <ThreeDots height="50" width="50" color={isDarkTheme ? "#fff" : "#000"} visible />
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
    return <div style={{ padding: 20 }}>No video data available</div>
  }

  // simple friendly date
  let publishedDistance = video.published_at || ""
  try {
    const parsed = new Date(video.published_at)
    if (!Number.isNaN(parsed.getTime())) publishedDistance = `${formatDistanceToNow(parsed)} ago`
  } catch (e) {}

  return (
    <Page data-testid="videoItemDetails">
      <PlayerWrapper>
        <ReactPlayer
          url={video.video_url}
          controls
          width="100%"
          height="500px"
          config={{ youtube: { playerVars: { modestbranding: 1, rel: 0 } } }}
        />
      </PlayerWrapper>

      <Title $themeMode={$themeMode}>{video.title}</Title>

      <ViewsAndDate $themeMode={$themeMode}>
        {video.view_count} views • {publishedDistance}
      </ViewsAndDate>

      <MetaRow>
        <LeftMeta>
          <ChannelImg src={video.channel?.profile_image_url} alt="channel logo" />
          <ChannelInfo>
            <ChannelName $themeMode={$themeMode}>{video.channel?.name}</ChannelName>
            <Subscribers $themeMode={$themeMode}>
              {video.channel?.subscriber_count} subscribers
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
