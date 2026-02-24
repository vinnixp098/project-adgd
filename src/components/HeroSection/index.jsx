import styles from './index.module.css';

export const HeroSection = () => {
    const scrollToContact = () => {
        const element = document.getElementById('contato');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={styles.container}>
                <div className={styles.content}>
                    <h1 className={styles.title}>
                        Justiça com <span className={styles.highlight}>Excelência</span> e <span className={styles.highlight}>Compromisso</span>
                    </h1>
                    <p className={styles.subtitle}>
                        Especializado em direito civil, penal e trabalhista. Defendemos seus direitos com dedicação e expertise.
                    </p>
                    <div className={styles.buttons}>
                        <button onClick={scrollToContact} className="btn btn-primary">
                            Agendar Consulta
                        </button>
                        <a href="#areas" className="btn btn-outline">
                            Áreas de Atuação
                        </a>
                    </div>
                    <div className={styles.features}>
                        <div className={styles.feature}>
                            <span className={styles.featureIcon}>⚖️</span>
                            <span>Mais de 15 anos de experiência</span>
                        </div>
                        <div className={styles.feature}>
                            <span className={styles.featureIcon}>💼</span>
                            <span>Atendimento personalizado</span>
                        </div>
                        <div className={styles.feature}>
                            <span className={styles.featureIcon}>🎯</span>
                            <span>Resultados comprovados</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.scrollDown}>
                <span>Role para baixo</span>
                <div className={styles.scrollArrow}></div>
            </div>
        </section>
    );
};

