export default function SocialSideRail() {
  return (
    <aside className="social-rail" aria-label="Usalama Reforms Forum on social media">
      <div className="social-rail-head">
        <span>From our socials</span>
        <h3>Latest posts</h3>
      </div>

      <section className="social-embed" aria-label="Facebook posts">
        <div className="social-embed-head">
          <strong>Facebook</strong>
          <a href="https://www.facebook.com/usalamaReforms" target="_blank" rel="noreferrer">
            Open page →
          </a>
        </div>
        <div className="social-frame-wrap">
          <div className="social-frame-fallback">
            <img src="/logo.webp" alt="" />
            <strong>Usalama Reforms Forum</strong>
            <span>Facebook posts load here when Facebook allows the embed.</span>
          </div>
          <iframe
            title="Usalama Reforms Forum Facebook timeline"
            src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FusalamaReforms&tabs=timeline&width=340&height=430&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false"
            width="340"
            height="430"
            loading="lazy"
            scrolling="no"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          />
        </div>
        <p className="social-fallback">
          If Facebook does not load here,{" "}
          <a href="https://www.facebook.com/usalamaReforms" target="_blank" rel="noreferrer">
            open the page directly
          </a>
          .
        </p>
      </section>

      <section className="social-embed" aria-label="X profile">
        <div className="social-embed-head">
          <strong>X</strong>
          <a href="https://x.com/usalamaforum" target="_blank" rel="noreferrer">
            Open profile →
          </a>
        </div>
        <div className="social-x-card">
          <img className="social-x-cover" src="/images/real/four-points-group.jpg" alt="" />
          <div className="social-x-body">
            <img className="social-x-logo" src="/logo.webp" alt="Usalama Reforms Forum" />
            <strong>Usalama Reforms Forum</strong>
            <span className="social-x-handle">@usalamaforum</span>
            <p>Democratic policing for Kenya: our security, our agenda.</p>
            <div className="social-x-tags" aria-label="Topics">
              <span>Police reform</span>
              <span>Community safety</span>
              <span>Accountability</span>
            </div>
            <a className="social-x-button" href="https://x.com/usalamaforum" target="_blank" rel="noreferrer">
              View latest posts on X →
            </a>
          </div>
        </div>
      </section>
    </aside>
  );
}
