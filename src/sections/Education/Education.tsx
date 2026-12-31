import { GraduationCap } from 'lucide-react';
import styles from './Education.module.css';

export default function Education() {
    return (
        <section id="education" className={styles.education}>
            <div className={styles.container}>
                <h2>EDUCATION.</h2>

                <div className={styles.grid}>
                    <article className={styles.card}>
                        <GraduationCap size={36} />
                        <span className={styles.period}>
                            2023 - 2025
                        </span>

                        <h3>George Mason University</h3>
                        <p>Master of Science in Information Systems</p>
                        <span className={styles.specialization}>
                            Cloud Computing
                        </span>

                        <div className={styles.gpa}>
                            <strong>3.90 / 4.00</strong>
                            <span>GPA</span>
                        </div>
                    </article>

                    <article className={styles.card}>
                        <GraduationCap size={36} />
                        <span className={styles.period}>
                            Graduated 2021
                        </span>

                        <h3>JNTU Hyderabad</h3>
                        <p>Bachelor of Technology</p>
                        <span className={styles.specialization}>
                            Computer Science & Engineering
                        </span>
                    </article>
                </div>
            </div>
        </section>
    );
}
