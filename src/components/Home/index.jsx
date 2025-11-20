// src/components/Home/index.jsx
import React, { useEffect, useState, useContext, useRef } from "react"
import styled from "styled-components"
import Cookies from "js-cookie"
import { ThreeDots } from "react-loader-spinner"

import NxtWatchContext from "../../context/NxtWatchContext"
import VideoCard from "../VideoCard"

const CACHE_KEY = "nxtwatch_cached_home_v1"
const FETCH_TIMEOUT_MS = 8000 // 8s timeout

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const Banner = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  background-image: url("https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png");
  background-size: cover;
  padding: 18px;
  border-radius: 8px;
  position: relative;
`

const BannerLogo = styled.img`
  width: 160px;
`

const BannerText = styled.p`
  color: #0f172a;
  font-size: 18px;
  font-weight: 600;
`

const SearchRow = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  width: 100%;
  max-width: 720px;
`

const SearchInput = styled.input`
  flex: 1;
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  outline: none;
  font-size: 15px;
  background-color: transparent;
  color: inherit;
`

const SearchButton = styled.button`
  padding: 10px 14px;
  border-radius: 6px;
  background: transparent;
  border: 1px solid ${p => (p.$themeMode === "dark" ? "#f9f9f9" : "#181818")};
  cursor: pointer;
`

const LoaderContainer = styled.div`
  text-align: center;
`

const VideosGrid = styled.ul`
  list-style: none;
  padding: 0;
  margin: 16px 0 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
`

const ErrorBox = styled.div`
  text-align: center;
  color: #ff0b37;
  padding: 24px;
`

export default function Home() {
  const { isDarkTheme } = useContext(NxtWatchContext)
  const themeMode = isDarkTheme ? "dark" : "light"

  const [showBanner, setShowBanner] = useState(true)
  const [searchText, setSearchText] = useState("")
  const [status, setStatus] = useState("idle") // idle | loading | success | failure | noResults
  const [videos, setVideos] = useState([])

  // track whether we used cache to render quickly
  const usedCacheRef = useRef(false)

  useEffect(() => {
    // Try to show cached results immediately for perceived performance
    const raw = localStorage.getItem(CACHE_KEY)
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setVideos(parsed)
          setStatus("success")
          usedCacheRef.current = true
        }
      } catch (e) {
        // ignore parse errors
        console.warn("Could not parse cached home videos", e)
      }
    }

    // Then fetch fresh
    fetchVideos("")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchWithTimeout = async (url, options = {}, timeoutMs = FETCH_TIMEOUT_MS) => {
    const controller = new AbortController()
    const id = setTimeout(() => controller.abort(), timeoutMs)
    try {
      const res = await fetch(url, { ...options, signal: controller.signal })
      clearTimeout(id)
      return res
    } catch (err) {
      clearTimeout(id)
      throw err
    }
  }

  const fetchVideos = async query => {
    // If we already rendered cache, still show a subtle loader but don't wipe UI instantly.
    const showGlobalLoading = !usedCacheRef.current
    if (showGlobalLoading) setStatus("loading")

    const jwtToken = Cookies.get("jwt_token")
    const url = `/apis/videos/all?search=${encodeURIComponent(query)}`
    const options = {
      method: "GET",
      headers: { Authorization: `Bearer ${jwtToken}` },
    }

    try {
      const res = await fetchWithTimeout(url, options, FETCH_TIMEOUT_MS)
      if (!res.ok) {
        // If we had cache, prefer to keep it and show a non-blocking error
        if (usedCacheRef.current) {
          setStatus("success") // keep cached UI
          console.warn("Fetch returned non-ok; keeping cache")
          return
        }
        setStatus("failure")
        return
      }

      const data = await res.json()
      const vids = Array.isArray(data.videos) ? data.videos : []
      if (!vids || vids.length === 0) {
        setVideos([])
        setStatus("noResults")
        // persist empty result too
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify([]))
        } catch (e) {}
        return
      }

      const cleaned = vids.map(v => ({
        id: v.id,
        title: v.title,
        thumbnailUrl: v.thumbnail_url || v.thumbnailUrl || "",
        channelName: v.channel?.name || v.channel_name || "",
        channelProfileUrl: v.channel?.profile_image_url || v.channel_profile_image || "",
        viewCount: v.view_count || v.viewCount || "",
      }))

      setVideos(cleaned)
      setStatus("success")
      // Save cache for next load
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(cleaned))
      } catch (e) {
        console.warn("Failed to cache videos", e)
      }
    } catch (err) {
      // Abort or network failure
      console.error("fetchVideos error:", err)
      if (usedCacheRef.current) {
        // keep cached UI but notify in console; show a small toast would be nicer
        setStatus("success")
      } else {
        setStatus("failure")
      }
    } finally {
      // Clear the cache-usage marker after first fetch cycle
      usedCacheRef.current = false
    }
  }

  const onSearch = () => {
    setStatus("loading")
    fetchVideos(searchText.trim())
  }

  const onKeyDown = e => {
    if (e.key === "Enter") {
      e.preventDefault()
      onSearch()
    }
  }

  return (
    <Page data-testid="home">
      {showBanner && (
        <Banner data-testid="banner">
          <BannerLogo
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="nxt watch logo"
          />
          <BannerText>Buy Nxt Watch Premium prepaid plans with UPI</BannerText>
          <button
            data-testid="close"
            onClick={() => setShowBanner(false)}
            aria-label="close banner"
            style={{
              position: "absolute",
              right: 12,
              top: 8,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: 18,
            }}
          >
            ✕
          </button>
        </Banner>
      )}

      <SearchRow>
        <SearchInput
          themeMode={themeMode}
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Search"
        />
        <SearchButton
          type="button"
          onClick={onSearch}
          data-testid="searchButton"
          $themeMode={themeMode}
        >
          Search
        </SearchButton>
      </SearchRow>

      {status === "loading" && (
        <LoaderContainer className="loader-container" data-testid="loader">
          <ThreeDots
            height="50"
            width="50"
            radius="9"
            color={isDarkTheme ? "#ffffff" : "#000000"}
            ariaLabel="three-dots-loading"
            visible={true}
          />
        </LoaderContainer>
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
          <p>We are having trouble completing your request. Please try again.</p>
          <button onClick={() => fetchVideos(searchText)}>Retry</button>
        </ErrorBox>
      )}

      {status === "noResults" && (
        <ErrorBox>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
            style={{ width: "60%", maxWidth: 360 }}
          />
          <h3>No search results found</h3>
          <p>Try different key words or remove search filter</p>
          <button onClick={() => fetchVideos("")}>Retry</button>
        </ErrorBox>
      )}

      {status === "success" && (
        <VideosGrid>
          {videos.map(video => (
            <li key={video.id}>
              <VideoCard video={video} $themeMode={themeMode} />
            </li>
          ))}
        </VideosGrid>
      )}
    </Page>
  )
}
