"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StreamPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [streamStatus, setStreamStatus] = useState("Live");

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        console.log("Video paused");
      } else {
        videoRef.current.play();
        console.log("Video playing");
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleRefresh = () => {
    console.log("Refreshing stream...");
    setStreamStatus("Updating...");

    if (videoRef.current) {
      // Simulate stream refresh by resetting video
      const currentTime = videoRef.current.currentTime;
      videoRef.current.currentTime = 0;
      console.log("Stream refreshed at timestamp:", currentTime);

      // Reset status after 1 second
      setTimeout(() => {
        setStreamStatus("Live");
        console.log("Stream status updated to Live");
      }, 1000);
    }
  };

  const handleVideoError = (error: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    console.error("Video playback error:", error);
  };

  const handleVideoLoad = () => {
    console.log("Video loaded successfully");
  };

  return (
    <div className="min-h-screen bg-black p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Champions League Live</h1>
          <div className="mt-2 flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-600 animate-pulse"></div>
            <span className="text-sm font-semibold text-red-600">{streamStatus}</span>
          </div>
        </div>

        {/* Video Player Card */}
        <Card className="mb-8 border-gray-800 bg-gray-900">
          <CardContent className="p-0">
            <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
              <video
                ref={videoRef}
                className="h-full w-full"
                controls={false}
                onError={handleVideoError}
                onLoadedMetadata={handleVideoLoad}
              >
                <source
                  src="https://www.w3schools.com/html/mov_bbb.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>

              {/* Play/Pause Overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40">
                  <div className="rounded-full bg-white bg-opacity-80 p-4">
                    <svg
                      className="h-8 w-8 text-black"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Controls */}
        <Card className="border-gray-800 bg-gray-900">
          <CardHeader>
            <CardTitle className="text-white">Stream Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={handlePlayPause}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                {isPlaying ? "Pause" : "Play"}
              </Button>
              <Button
                onClick={handleRefresh}
                className="flex-1 bg-gray-700 hover:bg-gray-600"
              >
                Refresh Stream
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Info Section */}
        <div className="mt-8 text-sm text-gray-400">
          <p>
            This is a mock Champions League live stream demonstration. Using sample video for
            proof of concept.
          </p>
          <p className="mt-2">Check browser console for event logs.</p>
        </div>
      </div>
    </div>
  );
}
