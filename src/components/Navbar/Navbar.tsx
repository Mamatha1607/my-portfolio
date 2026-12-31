import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const links = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'EDUCATION', href: '#education' },
    { label: 'SKILLS', href: '#skills' }
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setMenuOpen(false);
            }
        }

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <nav className={styles.navbar} aria-label="Main navigation">

            <a
                href="#home"
                className={styles.logo}
                onClick={closeMenu}
            >
                <span>&#10035;</span> MAMATHA.
            </a>

            <div
                id="navigation-links"
                className={`${styles.navLinks} ${
                    menuOpen ? styles.open : ''
                }`}
            >
                {links.map(link => (
                    <a
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                    >
                        {link.label}
                    </a>
                ))}
            </div>

            <div className={styles.actions}>
                <a
                    href="#contact"
                    className={styles.contactButton}
                    onClick={closeMenu}
                >
                    LET'S TALK &#8599;
                </a>

                <button
                    type="button"
                    className={styles.menuButton}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    aria-controls="navigation-links"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
}
