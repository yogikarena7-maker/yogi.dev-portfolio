import { DisciplineTabs } from '@/components/discipline-tabs'
import { PortraitCard } from '@/components/portrait-card'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

export function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-24 md:px-10 md:py-32"
    >
      <SectionLabel
        index="01"
        title="The person behind the work"
        note="A connected perspective"
      />

      <div className="mt-14 grid gap-14 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <PortraitCard />
        </Reveal>

        <div className="flex flex-col gap-10 md:col-span-7">
          <Reveal>
            <h2 className="text-4xl font-medium leading-[1.02] tracking-tighter text-balance sm:text-5xl lg:text-6xl">
              Clean architecture is the starting point.{' '}
              <span className="text-primary">Solid execution is the point.</span>
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-pretty">
              I connect native mobile engineering, AI APIs, and relational
              systems.
            </p>
            <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
              I build native Android apps with Kotlin and Jetpack Compose,
              PHP/MySQL web platforms, and AI-powered systems that use the
              Gemini API and Google OAuth2. The approach: clean architecture,
              secured user credentials, and shipping verified, runnable builds.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <DisciplineTabs />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
