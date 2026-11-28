import VideoCard from "./VideoCard";
import "./VideoShowcase.css";

export default function VideoShowcase() {
  return (
    <section className="vs">
      <div className="vs__container">
        <header className="vs__head">
          <span className="vs__badge">Watch Our Story</span>
          <h2 className="vs__title">See United Trade in Action</h2>
        </header>

        {/* Row 1: Text + 9:16 video */}
        <div className="vs__row">
          <div className="vs__text">
            <h3>Trade Smarter. Grow Faster.</h3>
            <p>
              Reliable sourcing, transparent pricing and on-time delivery —
              discover how we help your business reach new markets with confidence.
            </p>
            <a href="#contact" className="vs__cta">Get a Free Quote</a>
          </div>

         <VideoCard
  src="https://res.cloudinary.com/dvouucusn/video/upload/v1795886151/vertical_ukkqs9.mp4"
  ratio="9 / 16"
  className="vs__vertical"
/>
        </div>

        {/* Row 2: Full width video */}
      <VideoCard
  src="https://res.cloudinary.com/dvouucusn/video/upload/v1795886043/wide_gfdtsd.mp4"
  ratio="16 / 9"
  className="vs__wide"
/>
      </div>
    </section>
  );
}
