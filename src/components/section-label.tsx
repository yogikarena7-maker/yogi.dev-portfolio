export function SectionLabel({
  index,
  title,
  note,
}: {
  index: string
  title: string
  note: string
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-border pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
      <span>
        <span className="text-primary">{index}</span> / {title}
      </span>
      <span className="hidden sm:inline">{note}</span>
    </div>
  )
}
