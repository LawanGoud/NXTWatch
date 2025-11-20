// src/components/VideoCard/index.jsx
import React, { useState, useRef, useEffect } from "react"
import { Link } from "react-router-dom"
import styled, { keyframes } from "styled-components"
import useLazyLoadImage from "../../hooks/useLazyLoadImage"

/* ---------- Styled (use transient props starting with $) ---------- */

const Card = styled.article`
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: ${p => (p.$themeMode === "dark" ? "#0b0b0b" : "#ffffff")};
  padding: 8px;
  border-radius: 8px;
  box-shadow: ${p =>
    p.$themeMode === "dark" ? "none" : "0 1px 4px rgba(2,6,23,0.06)"};
  transition: transform 120ms ease, box-shadow 120ms ease;
  width: 100%;
  &:hover {
    transform: translateY(-6px);
    box-shadow: ${p =>
      p.$themeMode === "dark"
        ? "0 6px 20px rgba(0,0,0,0.6)"
        : "0 6px 20px rgba(2,6,23,0.08)"};
  }
`

const ThumbWrap = styled.div`
  width: 100%;
  border-radius: 6px;
  overflow: hidden;
  position: relative;
  background: ${p => (p.$themeMode === "dark" ? "#111" : "#f2f4f7")};
  aspect-ratio: 16 / 9;
  &::before { content: ""; display: block; padding-top: 56.25%; }
`

const ThumbInner = styled.div`
  position: absolute;
  inset: 0;
`

const ThumbImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: ${p => (p.hidden ? "none" : "block")};
`

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`

const Skeleton = styled.div`
  position: absolute;
  inset: 0;
  ${p =>
    p.$themeMode === "dark"
      ? "background-color: #1a1a1a;"
      : "background-color: #e6eefc;"}
  overflow: hidden;
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -40%;
    width: 40%;
    height: 100%;
    background: linear-gradient(
      90deg,
      rgba(255,255,255,0) 0%,
      rgba(255,255,255,0.18) 50%,
      rgba(255,255,255,0) 100%
    );
    animation: ${shimmer} 1s linear infinite;
  }
`

const MetaRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-start;
`

const ChannelImg = styled.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  background: ${p => (p.$themeMode === "dark" ? "#111" : "#f2f4f7")};
`

const TextGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
`

const Title = styled.h3`
  margin: 0;
  font-size: 16px;
  line-height: 1.2;
  color: ${p => (p.$themeMode === "dark" ? "#f1f5f9" : "#0f172a")};
`

const Channel = styled.p`
  margin: 0;
  font-size: 13px;
  color: ${p => (p.$themeMode === "dark" ? "#94a3b8" : "#475569")};
`

const TextSkeletonWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`

const LineSkeleton = styled.div`
  height: ${p => p.height || 12}px;
  width: ${p => p.width || "100%"};
  border-radius: 6px;
  background: ${p => (p.$themeMode === "dark" ? "#1b1b1b" : "#e6eefc")};
  position: relative;
  overflow: hidden;
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -40%;
    width: 40%;
    height: 100%;
    background: linear-gradient(
      90deg,
      rgba(255,255,255,0) 0%,
      rgba(255,255,255,0.12) 50%,
      rgba(255,255,255,0) 100%
    );
    animation: ${shimmer} 1s linear infinite;
    opacity: ${p => (p.$skeleton ? 1 : 0)};
  }
`

/* ---------- Component ---------- */

export default function VideoCard({ video = {}, $themeMode = "light" }) {
  const {
    id,
    thumbnailUrl,
    title,
    channelName,
    viewCount,
    channelProfileUrl,
    channel // optional nested shape
  } = video

  // refs for lazy-loading
  const thumbRef = useRef(null)
  const avatarRef = useRef(null)

  const lazyThumb = useLazyLoadImage(thumbRef, thumbnailUrl)
  const lazyAvatar = useLazyLoadImage(avatarRef, channelProfileUrl || channel?.profileUrl)

  const [thumbLoaded, setThumbLoaded] = useState(false)
  const [thumbErr, setThumbErr] = useState(false)

  const [avatarLoaded, setAvatarLoaded] = useState(false)
  const [avatarErr, setAvatarErr] = useState(false)

  useEffect(() => {
    // reset when src changes (recycling cards)
    setThumbLoaded(false)
    setThumbErr(false)
  }, [lazyThumb])

  useEffect(() => {
    setAvatarLoaded(false)
    setAvatarErr(false)
  }, [lazyAvatar])

  const showSkeleton = !thumbLoaded && !thumbErr

  // Choose the channel avatar src using many fallbacks
  const avatarSrc =
    lazyAvatar ||
    channelProfileUrl ||
    channel?.profileUrl ||
    channel?.profile_image_url ||
    "/placeholder-avatar.png" // add a placeholder in public/

  // Choose the thumbnail src using many fallbacks
  const thumbSrc =
    lazyThumb || thumbnailUrl || video.thumbnail_url || video.thumbnail || ""

  return (
    <Card $themeMode={$themeMode}>
      <Link to={`/videos/${id}`} style={{ textDecoration: "none" }}>
        <ThumbWrap $themeMode={$themeMode} ref={thumbRef}>
          <ThumbInner>
            {showSkeleton && <Skeleton $themeMode={$themeMode} />}
            {thumbSrc ? (
              <ThumbImg
                src={thumbSrc}
                alt="video thumbnail"
                hidden={!thumbLoaded || thumbErr}
                onLoad={() => setThumbLoaded(true)}
                onError={() => {
                  setThumbErr(true)
                  setThumbLoaded(false)
                }}
              />
            ) : (
              <div style={{ width: "100%", height: "100%" }} />
            )}

            {thumbErr && (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: $themeMode === "dark" ? "#cbd5e1" : "#64748b",
                  fontSize: 14,
                  padding: 8,
                  textAlign: "center",
                }}
              >
                Image unavailable
              </div>
            )}
          </ThumbInner>
        </ThumbWrap>

        <MetaRow>
          <div ref={avatarRef}>
            {!showSkeleton ? (
              avatarErr ? (
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: $themeMode === "dark" ? "#111" : "#f2f4f7",
                    flexShrink: 0,
                  }}
                />
              ) : (
                <ChannelImg
                  src={avatarSrc}
                  alt="channel logo"
                  $themeMode={$themeMode}
                  onLoad={() => setAvatarLoaded(true)}
                  onError={() => setAvatarErr(true)}
                />
              )
            ) : (
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: $themeMode === "dark" ? "#111" : "#f2f4f7",
                  flexShrink: 0,
                }}
              />
            )}
          </div>

          <TextGroup>
            {showSkeleton ? (
              <TextSkeletonWrap>
                <LineSkeleton height={16} width="80%" $skeleton $themeMode={$themeMode} />
                <LineSkeleton height={12} width="55%" $skeleton $themeMode={$themeMode} />
              </TextSkeletonWrap>
            ) : (
              <>
                <Title $themeMode={$themeMode}>{title}</Title>
                <Channel $themeMode={$themeMode}>
                  {channelName || channel?.name} • {viewCount}
                </Channel>
              </>
            )}
          </TextGroup>
        </MetaRow>
      </Link>
    </Card>
  )
}
