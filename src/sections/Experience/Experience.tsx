import { experiences } from '../../data/experience';
import styles from './Experience.module.css';

export default function Experience() {
    return (
        <section id="experience" className={styles.experience}>

            <div className={styles.container}>

                <div className={styles.heading}>
                    <h2>
                        WORK
                        <br />
                        EXPERIENCE.
                    </h2>
                </div>

                <div className={styles.timeline}>

                    {experiences.map(job => (
                        <article
                            key={job.id}
                            className={styles.job}
                        >
                            <div className={styles.dot} />

                            <span className={styles.period}>
                                {job.period}
                            </span>

                            <h3>{job.company}</h3>

                            <h4>{job.role}</h4>

                            <p>{job.description}</p>

                            <div className={styles.technologies}>
                                {job.technologies.map(tech => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>

                        </article>
                    ))}

                </div>

            </div>

        </section>
    );
}
