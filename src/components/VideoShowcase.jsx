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
  src="https://drive.google.com/file/d/1gvQfaNCHMwS_FyNkJrlt2PPVlqZ0108J/view?usp=drive_link"
  ratio="9 / 16"
  className="vs__vertical"
/>
        </div>

        {/* Row 2: Full width video */}
      <VideoCard
  src="https://drive.google.com/file/d/1VJ2jkn9A70PsQwcr87AUsZGCJPn9dEzE/view?usp=drivesdk"
  ratio="16 / 9"
  className="vs__wide"
/>
      </div>
    </section>
  );
}
