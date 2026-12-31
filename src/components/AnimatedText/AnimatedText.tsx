import { motion, useReducedMotion } from 'motion/react';
import styles from './AnimatedText.module.css';

interface AnimatedTextProps {
    text: string;
    className?: string;
}

export default function AnimatedText({
    text,
    className
}: AnimatedTextProps) {

    const reduceMotion = useReducedMotion();

    return (
        <h1 className={className} aria-label={text}>
            {text.split('').map((letter, index) => (
                <motion.span
                    key={index}
                    className={styles.letter}
                    aria-hidden="true"
                    initial={
                        reduceMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 35,
                                filter: 'blur(5px)'
                            }
                    }
                    animate={{
                        opacity: 1,
                        y: 0,
                        filter: 'blur(0px)'
                    }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.85,
                        delay: reduceMotion ? 0 : index * 0.065,
                        ease: [0.22, 1, 0.36, 1]
                    }}
                >
                    {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
            ))}
        </h1>
    );
}
