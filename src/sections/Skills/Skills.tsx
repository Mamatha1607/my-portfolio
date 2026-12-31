import { skillGroups } from '../../data/skills';
import styles from './Skills.module.css';

export default function Skills() {
    return (
        <section id="skills" className={styles.skills}>
            <div className={styles.container}>
                <h2>MY TOOLKIT.</h2>

                <div className={styles.grid}>
                    {skillGroups.map((group, index) => (
                        <article
                            key={group.title}
                            className={styles.group}
                        >
                            <h3>
                                <span>
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                {' / '}{group.title}
                            </h3>

                            <div className={styles.technologies}>
                                {group.technologies.map(tech => (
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
