export type Job = {
  id: number
  match: number
  posted: string
  applicants: number
  title: string
  company: string
  /** Fallback tile colour behind the initials when there's no logo. */
  companyColor: string
  /** Square brand mark. Absent → the card falls back to initials on the tile. */
  companyLogoUrl?: string | null
  location: string
  workMode: 'On-site' | 'Remote' | 'Hybrid'
  type: string
  level: string
  exp: string
  salary: string
  appliedDate: string | null
  badges: string[]
  saved: boolean
  hot?: boolean
}
