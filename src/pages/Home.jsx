import React from "react";

function Home() {
  return (
    <div className="overflow-hidden">
      <div className="w-screen">
        <video
          src="/videos/nike-sport.mp4"
          controls
          autoPlay
          loop
          muted
          playsInline
          className="w-full"
        ></video>
      </div>
    </div>
  );
}

export default Home;
