import ProjectCard from '../../components/ProjectCard/ProjectCard';
import { projects } from '../../data/projects';
import styles from './Projects.module.css';

export default function Projects() {
    return (
        <section id="projects" className={styles.projects}>

            <div className={styles.heading}>
                <h2>PROJECTS</h2>
            </div>

            <div className={styles.stack}>
                {projects.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                    />
                ))}
            </div>

        </section>
    );
}
