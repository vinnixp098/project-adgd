import styles from './index.module.css';

export const AboutSection = () => {
    return (
        <section id="about" className={styles.about}>
            <div className="container">
                <h2 className="section-title">Sobre o Advogado</h2>
                <div className={styles.content}>
                    <div className={styles.imageWrapper}>
                        <div className={styles.imageContainer}>
                            <div className={styles.placeholderImage}>
                                <span className={styles.initials}>RM</span>
                            </div>
                        </div>
                        <div className={styles.imageDecoration}></div>
                    </div>
                    <div className={styles.textContent}>
                        <h3 className={styles.name}>Renison Muniz</h3>
                        <p className={styles.title}>OAB/SP - Advogado OAB/SP 000.000</p>
                        
                        <div className={styles.description}>
                            <p>
                                Com mais de 15 anos de experiência no exercício da advocacia, 
                                dedico minha carreira à defesa dos direitos dos meus clientes com 
                                ética, comprometimento e excelência jurídica.
                            </p>
                            <p>
                                Formado em Direito pela Universidade de São Paulo (USP), especializei-me 
                                em diversas áreas do direito, sempre buscando atualização constante 
                                para oferecer as melhores soluções jurídicas.
                            </p>
                            <p>
                                Minha atuação é marcada pelo atendimento humanizado e personalizado, 
                                onde cada cliente recebe atenção individualizada e um estratégia 
                                jurídica adequada às suas necessidades específicas.
                            </p>
                        </div>

                        <div className={styles.values}>
                            <div className={styles.value}>
                                <span className={styles.valueNumber}>500+</span>
                                <span className={styles.valueText}>Casos resolvidos</span>
                            </div>
                            <div className={styles.value}>
                                <span className={styles.valueNumber}>15+</span>
                                <span className={styles.valueText}>Anos de experiência</span>
                            </div>
                            <div className={styles.value}>
                                <span className={styles.valueNumber}>98%</span>
                                <span className={styles.valueText}>Clientes satisfeitos</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

