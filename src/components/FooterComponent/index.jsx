import styles from './index.module.css';

export const FooterComponent = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.brand}>
                        <h3 className={styles.logo}>Renison Muniz</h3>
                        <p className={styles.tagline}>Advocacia & Consultoria Jurídica</p>
                        <p className={styles.description}>
                            Comprometido com a justiça e a defesa dos seus direitos. 
                            Atendimento humanizado e especializado.
                        </p>
                    </div>
                    
                    <div className={styles.links}>
                        <h4>Links Rápidos</h4>
                        <ul>
                            <li><a href="#home">Início</a></li>
                            <li><a href="#about">Sobre</a></li>
                            <li><a href="#areas">Áreas de Atuação</a></li>
                            <li><a href="#contato">Contato</a></li>
                        </ul>
                    </div>
                    
                    <div className={styles.contact}>
                        <h4>Contato</h4>
                        <ul>
                            <li>
                                <span className={styles.icon}>📍</span>
                                Av. Paulista, 1000 - São Paulo/SP
                            </li>
                            <li>
                                <span className={styles.icon}>📞</span>
                                (11) 99999-9999
                            </li>
                            <li>
                                <span className={styles.icon}>📧</span>
                                contato@renisonmuniz.adv.br
                            </li>
                        </ul>
                    </div>
                    
                    <div className={styles.social}>
                        <h4>Redes Sociais</h4>
                        <div className={styles.socialLinks}>
                            <a href="#" className={styles.socialLink} aria-label="Instagram">📷</a>
                            <a href="#" className={styles.socialLink} aria-label="LinkedIn">💼</a>
                            <a href="#" className={styles.socialLink} aria-label="Facebook">📘</a>
                        </div>
                    </div>
                </div>
                
                <div className={styles.bottom}>
                    <p>&copy; {currentYear} Renison Muniz Advocacia. Todos os direitos reservados.</p>
                    <p className={styles.oab}>OAB/SP 000.000</p>
                </div>
            </div>
        </footer>
    );
};

