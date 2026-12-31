export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="overflow-clip">
      <div className="wrap hero">
        <img
          className="hero-art"
          src="/images/illustration-working.svg"
          alt=""
          width="733"
          height="482"
          fetchPriority="high"
        />
        <div className="hero-copy">
          <h1 id="hero-heading" className="font-bold text-heading">
            More than just shorter links
          </h1>
          <p>
            Build your brand’s recognition and get detailed insights on how your links are performing.
          </p>
          <a href="#url" className="cta">Get Started</a>
        </div>
      </div>
    </section>
  )
}
