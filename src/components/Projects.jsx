import Section from './Section'
import ProjectCard from './ProjectCard'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Two projects that show how I approach problems, from optimisation and routing to transparent machine learning.">
      <div className="grid gap-8">
        {projects.map((p, i) => <ProjectCard key={p.title} p={p} index={i} />)}
      </div>
    </Section>
  )
}
