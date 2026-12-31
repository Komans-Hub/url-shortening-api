const features = [
  {
    id: 'brand-recognition',
    title: 'Brand Recognition',
    description: 'Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instil confidence in your content.',
  },
  {
    id: 'detailed-records',
    title: 'Detailed Records',
    description: 'See the date and time you shortened each link and how often you copied it in this browser. Copy counts don’t measure visits or clicks.',
  },
  {
    id: 'fully-customizable',
    title: 'Fully Customizable',
    description: 'Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.',
  },
]

export function Features() {
  return (
    <section id="features" aria-labelledby="features-heading" className="wrap text-center pt-[5.5rem] pb-20 lg:py-[7.5rem]">
      <h2 id="features-heading" className="section-title text-heading">Advanced Statistics</h2>
      <p className="mx-auto mt-3 max-w-[33.75rem] text-base leading-7 lg:mt-[1.125rem] lg:text-lg lg:leading-8">
        Track when you created your short links and how often you copied them, right here in this browser.
      </p>
      <div className="relative isolate mt-[5.5rem] grid gap-[5.75rem] lg:mt-[6.25rem] lg:grid-cols-3 lg:gap-[1.875rem] lg:text-left">
        <div className="absolute inset-y-0 left-1/2 -z-10 w-2 -translate-x-1/2 bg-cyan lg:inset-x-0 lg:top-[43%] lg:h-2 lg:w-full lg:translate-x-0" />
        {features.map(({ id, title, description }) => (
          <article id={id} key={id} className="relative rounded-card bg-surface px-8 pt-[4.75rem] pb-10 max-lg:[&:nth-child(3)]:pb-8 lg:self-start lg:[&:nth-child(3)]:mt-11 lg:last:mt-[5.5rem]">
            <div className="absolute -top-11 left-1/2 grid size-[5.5rem] -translate-x-1/2 place-items-center rounded-full bg-purple lg:left-8 lg:translate-x-0">
              <img src={`/images/icon-${id}.svg`} alt="" />
            </div>
            <h3 className="text-[1.375rem] leading-[2.0625rem] font-bold text-heading">{title}</h3>
            <p className="mt-[0.9375rem] text-[0.9375rem] leading-[1.625rem]">{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
