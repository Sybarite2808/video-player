// src/VideoPlayer.jsx
import { useRef, useState } from 'react';

const videoList = [
  { name: 'Big Buck Bunny', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
  { name: 'Local Video 1', src: '/assets/video1.mp4' },
  { name: 'Local Video 2', src: '/assets/video2.mp4' },
  { name: 'Local Video 3', src: '/assets/video3.mp4' },
];

const VideoPlayer = () => {
  const videoRef = useRef(null);
  const [currentVideo, setCurrentVideo] = useState(videoList[0].src);

  const playVideo = () => videoRef.current?.play();
  const pauseVideo = () => videoRef.current?.pause();
  const rewindVideo = () => {
    if (videoRef.current) videoRef.current.currentTime -= 5;
  };
  const forwardVideo = () => {
    if (videoRef.current) videoRef.current.currentTime += 5;
  };
  const fullscreenVideo = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const handleVideoChange = (e) => {
    setCurrentVideo(e.target.value);
    setTimeout(() => {
      videoRef.current?.play();
    }, 100); // slight delay to ensure video loads
  };

  return (
    <div>
      <h2>Video Player</h2>
      <select onChange={handleVideoChange} value={currentVideo}>
        {videoList.map((video, index) => (
          <option key={index} value={video.src}>{video.name}</option>
        ))}
      </select>
      <br /><br />
      <video ref={videoRef} src={currentVideo} width="640" controls />
      <br />
      <button onClick={playVideo}>Play</button>
      <button onClick={pauseVideo}>Pause</button>
      <button onClick={rewindVideo}>Rewind -5s</button>
      <button onClick={forwardVideo}>Forward +5s</button>
      <button onClick={fullscreenVideo}>Fullscreen</button>
    </div>
  );
};

export default VideoPlayer;
