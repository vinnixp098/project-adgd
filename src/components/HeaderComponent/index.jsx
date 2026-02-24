import { useState } from 'react';
import styles from './index.module.css';

export const HeaderComponent = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setMenuOpen(false);
    };

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <span className={styles.logoText}>Renison Muniz</span>
                    <span className={styles.logoSubtext}>Advocacia & Consultoria</span>
                </div>
                
                <button className={styles.menuToggle} onClick={toggleMenu} aria-label="Menu">
                    <span className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}></span>
                </button>

                <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
                    <ul className={styles.navList}>
                        <li><button onClick={() => scrollToSection('home')} className={styles.navLink}>Início</button></li>
                        <li><button onClick={() => scrollToSection('about')} className={styles.navLink}>Sobre</button></li>
                        <li><button onClick={() => scrollToSection('areas')} className={styles.navLink}>Áreas de Atuação</button></li>
                        <li><button onClick={() => scrollToSection('contato')} className={styles.navLink}>Contato</button></li>
                    </ul>
                    <button onClick={() => scrollToSection('contato')} className={styles.ctaButton}>
                        Agendar Consulta
                    </button>
                </nav>
            </div>
        </header>
    );
};
