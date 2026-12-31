import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/projects';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
    project: Project;
    index: number;
}

export default function ProjectCard({
    project,
    index
}: ProjectCardProps) {

    const cardStyle = {
        background: project.background,
        color: project.color,
        '--card-index': index,
        zIndex: index + 1
    } as CSSProperties;

    return (
        <article className={styles.card} style={cardStyle}>

            <div className={styles.cardHeader}>
                <span>
                    {String(project.id).padStart(2, '0')}
                    {' / '}
                    {project.category}
                </span>

                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                    >
                        <ArrowUpRight size={36} />
                    </a>
                )}
            </div>

            <div className={styles.content}>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className={styles.technologies}>
                    {project.technologies.map(tech => (
                        <span key={tech}>{tech}</span>
                    ))}
                </div>

                {project.demo && (
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.demoLink}
                    >
                        View Demo <ArrowUpRight size={18} />
                    </a>
                )}

            </div>
        </article>
    );
}
