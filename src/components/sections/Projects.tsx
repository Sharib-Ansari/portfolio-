import { portfolioData } from '../../data/portfolio';
import { StaggerGroup, StaggerItem } from '../motion/Reveal';
import { FeaturedProject } from '../ui/FeaturedProject';
import { ProjectCard } from '../ui/ProjectCard';
import { SectionHeading } from '../ui/SectionHeading';

export function Projects() {
  const featuredProject = portfolioData.projects.items.find((p) => p.featured);
  const secondaryProjects = portfolioData.projects.items.filter((p) => !p.featured);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-spacing relative">
      <div className="container-portfolio">
        <SectionHeading
          id="projects-heading"
          eyebrow={portfolioData.projects.eyebrow}
          title="Featured"
          highlight="Projects"
          subtitle={portfolioData.projects.subtitle}
        />

        {featuredProject && <FeaturedProject project={featuredProject} />}

        {secondaryProjects.length > 0 && (
          <StaggerGroup className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {secondaryProjects.map((project, index) => (
              <StaggerItem key={project.id} className="flex">
                <ProjectCard project={project} index={index} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </div>
    </section>
  );
}
