"use client"
const VideoResume = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Video Resume</h2>
          <p className="space-y-4 px-6 py-6 text-[15px] leading-relaxed text-muted">A little introduction to who I am and what I build.</p>
        </div>

        <div className="video-resume">
          <iframe
            src="https://www.youtube.com/embed/4X9HC_VI7Pg?si=gOcwBnoKcS1bnIMR"
            title="Tamal Chakraborty - Video Resume"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>

      <style jsx>{`
        .video-resume {
          width: 100%;
          max-width: 900px;
          margin: 2rem auto 0;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--surface);
        }

        .video-resume iframe {
          width: 100%;
          height: 100%;
          display: block;
          border: 0;
        }

        @media (max-width: 640px) {
          .video-resume {
            margin-top: 1.25rem;
            border-radius: 12px;
          }
        }
      `}</style>
    </section>
  );
};

export default VideoResume;
