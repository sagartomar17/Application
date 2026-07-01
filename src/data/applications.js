import industries from './industries'

const applications = industries.map((industry, index) => ({
  id: index + 1,
  slug: industry.slug,
  title: industry.name,
  tagline: industry.tagline,
  description: industry.summary,
  details: industry.description,
  focusAreas: industry.focusAreas,
  icon: industry.icon,
  color: industry.color,
}))

export default applications
