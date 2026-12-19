interface Skill {
  name: string
  count: number
  level: string
  category: string
  icon: string
  percentage?: number
}

interface SkillCardProps {
  skill: Skill
  index: number
}

const ROTATIONS = ['-0.5deg', '0.6deg', '-0.7deg', '0.4deg']

const CATEGORY_COLORS: Record<string, string> = {
  'Programming Languages': '#cf4429',
  'Frameworks and Libraries': '#2456c4',
  'Tools': '#2e7d4f',
}

export default function SkillCard({ skill, index }: SkillCardProps) {
  const color = CATEGORY_COLORS[skill.category] || 'var(--paper-mu)'

  return (
    <div
      className="paper"
      style={{
        '--rot': ROTATIONS[index % ROTATIONS.length],
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      } as React.CSSProperties}
    >
      <span
        className="font-mono"
        style={{
          width: 34,
          height: 34,
          flex: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: `2px solid ${color}`,
          color,
          borderRadius: 4,
          fontWeight: 700,
          fontSize: '0.9rem',
        }}
      >
        {skill.name.charAt(0)}
      </span>
      <span className="flex-1 min-w-0">
        <span className="flex items-center justify-between gap-2">
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{skill.name}</span>
          <span className="font-mono" style={{ fontSize: '0.64rem', color: 'var(--paper-mu)' }}>
            {skill.level}
          </span>
        </span>
        <span
          style={{
            display: 'block',
            height: 3,
            borderRadius: 2,
            background: 'var(--paper-bd)',
            marginTop: 6,
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              display: 'block',
              height: '100%',
              width: `${Math.min(skill.percentage ?? skill.count / 100, 100)}%`,
              background: color,
            }}
          />
        </span>
      </span>
    </div>
  )
}