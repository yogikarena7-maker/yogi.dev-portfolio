import { JourneyTimeline } from '@/components/journey-timeline'
import { SectionLabel } from '@/components/section-label'

export function Journey() {
  return (
    <section
      id="journey"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-24 md:px-10 md:py-32"
    >
      <SectionLabel
        index="03"
        title="Academic foundation"
        note="A journey in motion"
      />
      <JourneyTimeline />
    </section>
  )
}
