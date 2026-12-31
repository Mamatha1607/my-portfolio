import styles from './About.module.css';

export default function About() {
    return (
        <section id="about" className={styles.about}>

            <div className={styles.content}>

                <h2>
                    ABOUT
                    <br />
                    ME.
                </h2>

                <div className={styles.description}>

                    <p className={styles.philosophy}>
                        “AI can generate a thousand lines of code,
                        but it takes curiosity to know which ones
                        are worth writing.”
                    </p>

                    <p>
                        I'm a software engineer who enjoys
                        questioning, experimenting, and
                        building beyond the obvious.
                    </p>

                    <p>
                        Give me an interesting problem,
                        a cup of coffee, and enough room
                        to experiment, and I'm in my element.
                    </p>

                </div>

            </div>

        </section>
    );
}
