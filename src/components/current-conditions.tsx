import { WeatherIcon } from '@/components/weather-icon'
import { formatClock, formatWeekday, toTemperature } from '@/lib/format'
import type { Place, Unit, WeatherData } from '@/lib/types'
import { describeWeather } from '@/lib/weather-codes'

export function CurrentConditions({
  place,
  weather,
  unit,
}: {
  place: Place
  weather: WeatherData
  unit: Unit
}) {
  const { current, daily } = weather
  const condition = describeWeather(current.code)
  const today = daily[0]

  return (
    <section aria-labelledby="place-heading" className="flex flex-col gap-3">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-foreground/75">
        {formatWeekday(current.time, 'long')} · {formatClock(current.time)} local
      </p>
      <div>
        <h1
          id="place-heading"
          className="text-balance font-serif text-4xl leading-tight md:text-6xl"
        >
          {place.name}
        </h1>
        {place.region && <p className="mt-1 text-foreground/75">{place.region}</p>}
      </div>

      <p className="font-serif text-[clamp(7rem,19vw,15rem)] leading-[0.85] tracking-tight">
        <span className="sr-only">Current temperature </span>
        {toTemperature(current.temperature, unit)}
        <span className="text-primary">°</span>
      </p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base md:text-lg">
        <span className="flex items-center gap-2 font-medium">
          <WeatherIcon code={current.code} isDay={current.isDay} className="size-5 text-primary" />
          {condition.label}
        </span>
        <span className="text-foreground/75">
          Feels like {toTemperature(current.apparentTemperature, unit)}°
        </span>
        {today && (
          <span className="tabular-nums text-foreground/75">
            <span className="sr-only">High </span>
            <span aria-hidden="true">H </span>
            {toTemperature(today.max, unit)}°<span aria-hidden="true"> · L </span>
            <span className="sr-only">, low </span>
            {toTemperature(today.min, unit)}°
          </span>
        )}
      </div>
    </section>
  )
}
