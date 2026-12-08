import {
  ArrowUp,
  Cloud,
  Droplets,
  Eye,
  Gauge,
  type LucideIcon,
  Sun,
  Sunrise,
  Umbrella,
  Wind,
} from 'lucide-react'
import {
  compassDirection,
  distanceUnit,
  formatClock,
  minutesOfDay,
  precipitationUnit,
  speedUnit,
  toDistance,
  toPrecipitation,
  toSpeed,
  uvLabel,
} from '@/lib/format'
import type { Unit, WeatherData } from '@/lib/types'

function MetricCard({
  icon: Icon,
  label,
  value,
  unit,
  detail,
  children,
}: {
  icon: LucideIcon
  label: string
  value: string | number
  unit?: string
  detail: string
  children?: React.ReactNode
}) {
  return (
    <li className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-5">
      <div className="flex min-h-8 items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <Icon aria-hidden="true" className="size-4 text-primary" />
          {label}
        </h3>
        {children && <span className="hidden shrink-0 items-center sm:flex">{children}</span>}
      </div>
      <div className="mt-auto">
        <p className="font-serif text-4xl leading-none tabular-nums md:text-5xl">
          {value}
          {unit && <span className="ml-1.5 font-sans text-sm text-muted-foreground">{unit}</span>}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
      </div>
    </li>
  )
}

function Meter({ percent }: { percent: number }) {
  return (
    <span aria-hidden="true" className="h-1.5 w-14 overflow-hidden rounded-full bg-accent">
      <span
        className="block h-full rounded-full bg-primary"
        style={{ width: `${Math.max(4, Math.min(100, percent))}%` }}
      />
    </span>
  )
}

function SunArc({ progress }: { progress: number }) {
  const visible = progress >= 0 && progress <= 1
  const angle = Math.PI * progress
  return (
    <svg aria-hidden="true" viewBox="0 0 64 36" className="h-8 w-14 overflow-visible">
      <path
        d="M 4 32 A 28 28 0 0 1 60 32"
        fill="none"
        className="stroke-border"
        strokeWidth="2"
        strokeDasharray="3 3"
      />
      {visible && (
        <circle
          cx={32 - 28 * Math.cos(angle)}
          cy={32 - 28 * Math.sin(angle)}
          r="4"
          className="fill-primary"
        />
      )}
    </svg>
  )
}

export function MetricsGrid({ weather, unit }: { weather: WeatherData; unit: Unit }) {
  const { current, daily } = weather
  const today = daily[0]
  const now = minutesOfDay(current.time)
  const sunrise = minutesOfDay(today.sunrise)
  const sunset = minutesOfDay(today.sunset)

  return (
    <section aria-labelledby="details-heading" className="flex flex-col gap-5">
      <h2 id="details-heading" className="font-serif text-3xl md:text-4xl">
        Right now
      </h2>
      <ul className="grid grid-cols-2 gap-3 md:gap-4">
        <MetricCard
          icon={Wind}
          label="Wind"
          value={toSpeed(current.windSpeed, unit)}
          unit={speedUnit(unit)}
          detail={`From the ${compassDirection(current.windDirection)}, gusts ${toSpeed(current.windGusts, unit)} ${speedUnit(unit)}`}
        >
          <ArrowUp
            aria-hidden="true"
            className="size-5"
            style={{ transform: `rotate(${current.windDirection + 180}deg)` }}
          />
        </MetricCard>
        <MetricCard
          icon={Droplets}
          label="Humidity"
          value={current.humidity}
          unit="%"
          detail={current.humidity > 70 ? 'Humid air' : current.humidity < 30 ? 'Dry air' : 'Comfortable'}
        >
          <Meter percent={current.humidity} />
        </MetricCard>
        <MetricCard
          icon={Sun}
          label="UV index"
          value={Math.round(current.uvIndex)}
          detail={`${uvLabel(current.uvIndex)} now, peaks at ${Math.round(today.uvMax)} today`}
        >
          <Meter percent={(current.uvIndex / 11) * 100} />
        </MetricCard>
        <MetricCard
          icon={Umbrella}
          label="Precipitation"
          value={toPrecipitation(today.precipitationSum, unit)}
          unit={precipitationUnit(unit)}
          detail={`${today.precipitationProbability}% chance today`}
        >
          <Meter percent={today.precipitationProbability} />
        </MetricCard>
        <MetricCard
          icon={Eye}
          label="Visibility"
          value={toDistance(current.visibility, unit)}
          unit={distanceUnit(unit)}
          detail={current.visibility >= 10 ? 'Clear view' : current.visibility >= 4 ? 'Light haze' : 'Reduced visibility'}
        />
        <MetricCard
          icon={Gauge}
          label="Pressure"
          value={Math.round(current.pressure)}
          unit="hPa"
          detail={current.pressure >= 1013 ? 'Higher than standard' : 'Lower than standard'}
        />
        <MetricCard
          icon={Cloud}
          label="Cloud cover"
          value={current.cloudCover}
          unit="%"
          detail={current.cloudCover > 75 ? 'Mostly covered' : current.cloudCover > 30 ? 'Broken cloud' : 'Open sky'}
        >
          <Meter percent={current.cloudCover} />
        </MetricCard>
        <MetricCard
          icon={Sunrise}
          label="Daylight"
          value={formatClock(today.sunrise)}
          detail={`Sunset at ${formatClock(today.sunset)}`}
        >
          <SunArc progress={(now - sunrise) / Math.max(1, sunset - sunrise)} />
        </MetricCard>
      </ul>
    </section>
  )
}
