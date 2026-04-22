interface Props {
  name: string
}

export default function SkillBadge({ name }: Props) {
  return (
    <span className="font-mono text-xs px-3 py-1 border border-dark-border text-dark-muted hover:border-brand hover:text-brand transition-all cursor-default">
      {name}
    </span>
  )
}
