export const BackgroundVideo = () => (
  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
    <video
      className="h-full w-full object-cover opacity-20"
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      poster="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80"
    >
      <source src="https://videos.pexels.com/video-files/3141208/3141208-sd_640_360_25fps.mp4" type="video/mp4" />
    </video>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(244,183,49,0.24),transparent_42%),radial-gradient(circle_at_80%_10%,rgba(0,0,0,0.22),transparent_38%)]" />
    <div className="absolute inset-0 bg-slate-950/60" />
  </div>
);
