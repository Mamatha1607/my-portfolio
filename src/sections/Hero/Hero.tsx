import type { MouseEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Mail, Code2, MapPin } from 'lucide-react';
import heroImage from '../../assets/hero.png';
import styles from './Hero.module.css';

const technologies = ["Java", "Python", "Spring Boot", "FastAPI", "Kafka", "PostgreSQL", "Azure", "RAG"];

export default function Hero() {
    const reducedMotion = useReducedMotion();

    const entrance = (index: number) => ({
        initial: {
            opacity: 0,
            y: reducedMotion ? 0 : 24
        },
        animate: {
            opacity: 1,
            y: 0
        },
        transition: {
            duration: reducedMotion ? 0 : 0.65,
            delay: reducedMotion ? 0 : index * 0.12
        }
    });

    function handlePointer(event: MouseEvent<HTMLElement>) {
        const card = event.currentTarget;
        const bounds = card.getBoundingClientRect();

        card.style.setProperty(
            '--mouse-x',
            `${event.clientX - bounds.left}px`
        );

        card.style.setProperty(
            '--mouse-y',
            `${event.clientY - bounds.top}px`
        );
    }

    return (
        <section id="home" className={styles.hero}>

            

            <div className={styles.bento}>

                {/* Introduction */}

                <motion.article
                    className={`${styles.card} ${styles.introduction}`}
                    onMouseMove={handlePointer}
                    {...entrance(0)}
                >
                    <div className={styles.introTop}>
                        <span className={styles.eyebrow}>
                            HELLO, WORLD.
                        </span>
                        <Code2 size={24} />
                    </div>

                    <div className={styles.introContent}>
                        <p className={styles.name}>
                            Mamatha Iruvaram.
                        </p>

                        <h1>
                            Software
                            <br />
                            Engineer<span>.</span>
                        </h1>

                        <p className={styles.description}>
                            I build reliable backend systems, design APIs, and explore how AI can solve real-world problems.
                        </p>
                    </div>

                    <div className={styles.actions}>
                        <a
                            href="#projects"
                            className={styles.primaryButton}
                        >
                            Explore my work
                            <ArrowUpRight size={17} />
                        </a>

                        <a
                            href={`${import.meta.env.BASE_URL}resume.pdf`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.secondaryButton}
                        >
                            Resume
                            <ArrowUpRight size={17} />
                        </a>
                    </div>
                </motion.article>

                {/* Portrait */}

                <motion.article
                    className={`${styles.card} ${styles.portrait}`}
                    onMouseMove={handlePointer}
                    {...entrance(1)}
                >
                    <span className={styles.portraitLabel}>
                        THE HUMAN BEHIND THE CODE
                    </span>

                    <div className={styles.ringOne} />
                    <div className={styles.ringTwo} />

                    <img
                        src={heroImage}
                        alt="Mamatha Iruvaram"
                        fetchPriority="high"
                    />

                    <div className={styles.location}>
                        <MapPin size={14} />
                        San Francisco Bay Area
                    </div>
                </motion.article>

                {/* Featured project */}

                <motion.a
                    href="#projects"
                    className={`${styles.card} ${styles.project}`}
                    onMouseMove={handlePointer}
                    {...entrance(2)}
                >
                    <div className={styles.cardHeader}>
                        <span>CURRENTLY BUILDING</span>
                        <ArrowUpRight size={22} />
                    </div>

                    <h2>MeetIQ</h2>

                    <p>AI Meeting Intelligence</p>

                    <div
                        className={styles.waveform}
                        aria-hidden="true"
                    >
                        {Array.from({ length: 32 }, (_, index) => (
                            <span
                                key={index}
                                style={{
                                    height: `${8 + Math.abs(
                                        Math.sin(index * 1.8) *
                                        Math.cos(index * 0.32)
                                    ) * 30}px`,
                                    animationDelay: `${index * 0.065}s`
                                }}
                            />
                        ))}
                    </div>
                </motion.a>

                {/* Technical skills */}

                <motion.article
                    className={`${styles.card} ${styles.toolkit}`}
                    onMouseMove={handlePointer}
                    {...entrance(3)}
                >
                    <div className={styles.cardHeader}>
                        <span>WHAT I WORK WITH</span>
                        <Code2 size={22} />
                    </div>

                    <h2>Tech Stack.</h2>

                    <div className={styles.technologies}>
                        {technologies.map(technology => (
                            <span key={technology}>
                                {technology}
                            </span>
                        ))}
                    </div>
                </motion.article>

                {/* Contact */}

<motion.article
    className={`${styles.card} ${styles.contact}`}
    onMouseMove={handlePointer}
    {...entrance(4)}
>
    <div className={styles.cardHeader}>
        <span>LET'S CONNECT</span>
        <ArrowUpRight size={22} />
    </div>

    <a href="#contact" className={styles.contactTitle}>
        Say hello.
    </a>

    <div className={styles.socials}>
        <a
            href="https://github.com/Mamatha1607"
            target="_blank"
            rel="noopener noreferrer"
        >
            GitHub <ArrowUpRight size={13} />
        </a>

        <a
            href="https://www.linkedin.com/in/mamatha16/"
            target="_blank"
            rel="noopener noreferrer"
        >
            LinkedIn <ArrowUpRight size={13} />
        </a>

        <a
            href="mailto:mamathaa.1316@gmail.com"
            aria-label="Email"
        >
            <Mail size={20} />
        </a>
    </div>

    <p>Good things start with a conversation.</p>
</motion.article>

            </div>

            <div className={styles.footer}>
                <span>DESIGNED WITH CURIOSITY.</span>
                <a href="#about">SCROLL TO EXPLORE ↓</a>
            </div>

        </section>
    );
}





