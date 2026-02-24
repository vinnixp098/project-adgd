import styles from './index.module.css';

export const AcademicSection = () => {
    const academicData = [
        {
            degree: 'Pós-Graduação em Direito Civil e Processual Civil',
            institution: 'Instituto de Defesa da OAB/SP',
            year: '2015',
            description: 'Especialização avançada em direito civil e processo civil, com ênfase em contratos e responsabilidade civil.'
        },
        {
            degree: 'Pós-Graduação em Direito Penal e Processual Penal',
            institution: 'Universidade Presbiteriana Mackenzie',
            year: '2012',
            description: 'Formação especializada em direito penal, com foco em defesa criminal e processo penal.'
        },
        {
            degree: 'Bacharel em Direito',
            institution: 'Universidade de São Paulo (USP)',
            year: '2008',
            description: 'Formação sólida em todas as áreas do direito, com participação em atividades complementares.'
        }
    ];

    return (
        <section id="academic" className={styles.academic}>
            <div className="container">
                <h2 className="section-title">Formação Acadêmica</h2>
                <div className={styles.timeline}>
                    {academicData.map((item, index) => (
                        <div key={index} className={styles.timelineItem}>
                            <div className={styles.yearBadge}>
                                <span>{item.year}</span>
                            </div>
                            <div className={styles.card}>
                                <h3 className={styles.degree}>{item.degree}</h3>
                                <p className={styles.institution}>{item.institution}</p>
                                <p className={styles.description}>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

