import styles from './index.module.css';

export const PracticeAreasSection = () => {
    const areasData = [
        {
            icon: '⚖️',
            title: 'Direito Civil',
            description: 'Contratos, responsabilidade civil, direito do consumidor, disputas familiares, inventários e planejamento sucessório.'
        },
        {
            icon: '🏛️',
            title: 'Direito Penal',
            description: 'Defesa em processos criminais, atuação em inquéritos policiais, recursos criminais e acompanhamento em juizados especiais.'
        },
        {
            icon: '💼',
            title: 'Direito Trabalhista',
            description: 'Defesa dos direitos dos trabalhadores, rescisões indiretas, assédio moral, horas extras e danos morais.'
        },
        {
            icon: '🏢',
            title: 'Direito Empresarial',
            description: 'Consultoria jurídica para empresas, elaboração de contratos, fusões e aquisições, e compliance legal.'
        },
        {
            icon: '📋',
            title: 'Direito Tributário',
            description: 'Planejamento tributário, recuperação de créditos, defesa em execuções fiscais e consultorias tributárias.'
        },
        {
            icon: '🏠',
            title: 'Direito Imobiliário',
            description: 'Contratos de compra e venda, locação, regularização de imóveis, usucapião e disputas condominiais.'
        }
    ];

    return (
        <section id="areas" className={styles.areas}>
            <div className="container">
                <h2 className="section-title">Áreas de Atuação</h2>
                <p className={styles.subtitle}>
                    Especialidades jurídicas para atender suas necessidades com excelência e conhecimento técnico
                </p>
                <div className={styles.grid}>
                    {areasData.map((area, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <span className={styles.icon}>{area.icon}</span>
                            </div>
                            <h3 className={styles.title}>{area.title}</h3>
                            <p className={styles.description}>{area.description}</p>
                            <button className={styles.learnMore}>Saiba mais →</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

