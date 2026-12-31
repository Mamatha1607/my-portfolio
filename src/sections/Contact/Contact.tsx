import { useState, useRef, type FormEvent } from 'react';
import { ArrowUpRight, Send, LoaderCircle } from 'lucide-react';
import styles from './Contact.module.css';

const EMAIL = 'mamathaa.1316@gmail.com';
const FORM_ENDPOINT = 'https://formspree.io/f/mrpkdqyw';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<FormStatus>('idle');
    const submitting = useRef(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (submitting.current) return;

        submitting.current = true;
        setStatus('sending');

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    subject: subject.trim(),
                    message: message.trim()
                })
            });

            if (!response.ok) {
                throw new Error('Submission failed');
            }

            setStatus('success');
            setName('');
            setEmail('');
            setSubject('');
            setMessage('');

        } catch {
            setStatus('error');
        } finally {
            submitting.current = false;
        }
    }

    return (
        <section id="contact" className={styles.contact}>
            <div className={styles.container}>

                <div className={styles.eyebrow}>
                    06 / GET IN TOUCH
                </div>

                <div className={styles.layout}>
                    <div className={styles.info}>

                        <h2>LET'S<br />CONNECT.</h2>

                        <p>
                            Have an opportunity, an interesting engineering
                            challenge, or something worth building together?
                            I'd love to hear from you.
                        </p>

                        <a
                            href={`mailto:${EMAIL}`}
                            className={styles.emailLink}
                        >
                            {EMAIL}
                            <ArrowUpRight size={18} />
                        </a>

                        <div className={styles.socials}>
                            <a
                                href="https://github.com/Mamatha1607"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub profile"
                            >
                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.78 1.86 3.26 1.16.1-.73.39-1.23.71-1.51-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v2.89c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/>
                                </svg>
                                <span>GitHub</span>
                            </a>

                            <a
                                href="https://www.linkedin.com/in/mamatha16/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn profile"
                            >
                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96C2 21.32 2.69 22 3.55 22h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM7.93 18.74H4.97V9.2h2.96v9.54ZM6.45 7.89a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.29 10.85h-2.96V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.72H9.48V9.2h2.84v1.3h.04a3.11 3.11 0 0 1 2.8-1.54c3 0 3.58 1.98 3.58 4.55v5.23Z"/>
                                </svg>
                                <span>LinkedIn</span>
                            </a>
                        </div>
                    </div>

                    <form
                        className={styles.form}
                        onSubmit={handleSubmit}
                        aria-busy={status === 'sending'}
                    >
                        <div className={styles.twoColumns}>
                            <label>
                                <span>Your name</span>
                                <input
                                    type="text"
                                    name="name"
                                    value={name}
                                    onChange={event => setName(event.target.value)}
                                    placeholder="Jane Smith"
                                    autoComplete="name"
                                    maxLength={100}
                                    disabled={status === 'sending'}
                                    required
                                />
                            </label>

                            <label>
                                <span>Your email</span>
                                <input
                                    type="email"
                                    name="email"
                                    value={email}
                                    onChange={event => setEmail(event.target.value)}
                                    placeholder="jane@example.com"
                                    autoComplete="email"
                                    disabled={status === 'sending'}
                                    required
                                />
                            </label>
                        </div>

                        <label>
                            <span>Subject</span>
                            <input
                                type="text"
                                name="subject"
                                value={subject}
                                onChange={event => setSubject(event.target.value)}
                                placeholder="Let's discuss an opportunity"
                                maxLength={200}
                                disabled={status === 'sending'}
                                required
                            />
                        </label>

                        <label>
                            <span>Your message</span>
                            <textarea
                                name="message"
                                value={message}
                                onChange={event => setMessage(event.target.value)}
                                placeholder="Tell me a little about what you have in mind..."
                                rows={5}
                                maxLength={5000}
                                disabled={status === 'sending'}
                                required
                            />
                        </label>

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                        >
                            {status === 'sending' ? (
                                <>
                                    Sending...
                                    <LoaderCircle
                                        size={18}
                                        className={styles.spinner}
                                    />
                                </>
                            ) : (
                                <>
                                    Send message
                                    <Send size={18} />
                                </>
                            )}
                        </button>

                        <div aria-live="polite">
                            {status === 'success' && (
                                <div className={styles.success}>
                                    Thank you! Your message has been submitted.
                                    I'll get back to you soon.
                                </div>
                            )}

                            {status === 'error' && (
                                <div className={styles.error}>
                                    Unable to send your message.
                                    Please try again or email me directly.
                                </div>
                            )}
                        </div>
                    </form>
                </div>

                <footer className={styles.footer}>
                    <span>
                        &copy; {new Date().getFullYear()} Mamatha Iruvaram.
                    </span>
                    <a href="#home">BACK TO TOP &uarr;</a>
                </footer>

            </div>
        </section>
    );
}
