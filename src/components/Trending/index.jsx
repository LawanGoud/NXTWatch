// src/components/Trending/index.jsx
import React, { useEffect, useState, useContext, useCallback } from "react";
import styled from "styled-components";
import Cookies from "js-cookie";
import { ThreeDots } from "react-loader-spinner";
import NxtWatchContext from "../../context/NxtWatchContext";
import VideoCard from "../VideoCard";

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const TitleBar = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-radius: 6px;
  background: ${p => (p.$themeMode === "dark" ? "#1f2937" : "#f1f5f9")};
`;

const Title = styled.h2`
  margin: 0;
  font-size: 20px;
  color: ${p => (p.$themeMode === "dark" ? "#fff" : "#0f172a")};
`;

const VideosGrid = styled.ul`
  list-style: none;
  padding: 0;
  margin: 16px 0 0 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
`;

const LoaderContainer = styled.div`
  text-align: center;
`;

export default function Trending() {
  const { isDarkTheme } = useContext(NxtWatchContext);
  const $themeMode = isDarkTheme ? "dark" : "light";

  const [status, setStatus] = useState("idle");
  const [videos, setVideos] = useState([]);

  const fetchTrending = useCallback(async () => {
    setStatus("loading");
    const jwtToken = Cookies.get("jwt_token");
    const url = `/apis/videos/trending`;
    const options = {
      method: "GET",
      headers: { Authorization: `Bearer ${jwtToken}` },
    };

    try {
      const res = await fetch(url, options);
      if (!res.ok) {
        setStatus("failure");
        return;
      }
      const data = await res.json();

      const cleaned = (data.videos || []).map((v) => ({
        id: v.id,
        title: v.title,
        thumbnailUrl: v.thumbnail_url,
        channelName: v.channel?.name,
        channelProfileUrl: v.channel?.profile_image_url,
        viewCount: v.view_count,
      }));

      setVideos(cleaned);
      setStatus("success");
    } catch (_err) {
      setStatus("failure");
    }
  }, []);

  useEffect(() => {
    fetchTrending();
  }, [fetchTrending]);

  return (
    <Page data-testid="trending">
      <TitleBar $themeMode={$themeMode}>
        <Title $themeMode={$themeMode}>Trending</Title>
      </TitleBar>

      {status === "loading" && (
        <LoaderContainer data-testid="loader">
          <ThreeDots height="50" width="50" color={isDarkTheme ? "#fff" : "#000"} />
        </LoaderContainer>
      )}

      {status === "failure" && (
        <div style={{ textAlign: "center" }}>
          <h3>Failed to fetch videos</h3>
          <button onClick={fetchTrending}>Retry</button>
        </div>
      )}

      {status === "success" && (
        <VideosGrid>
          {videos.map((video) => (
            <li key={video.id}>
              <VideoCard video={video} $themeMode={$themeMode} />
            </li>
          ))}
        </VideosGrid>
      )}
    </Page>
  );
}
