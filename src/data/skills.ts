export interface SkillGroup {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  { category: 'Backend', items: ['PHP', 'Laravel', 'Java', 'Spring Boot'] },
  { category: 'Frontend', items: ['TypeScript', 'React', 'Inertia.js', 'Tailwind CSS', 'Next.js'] },
  { category: 'Testing', items: ['Pest PHP'] },
  {
    category: 'Infra & Tooling',
    items: ['Docker', 'MinIO / S3', 'SQL Databse', 'PHPStan', 'Rector', 'Biome'],
  },
  { category: 'Dev environment', items: ['Linux', 'WSL'] },
]
