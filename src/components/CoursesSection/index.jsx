import styles from './index.module.css';

export const CoursesSection = () => {
    const coursesData = [
        {
            title: 'Direito Civil e Responsabilidade Civil',
            institution: 'Instituto Brasileiro de Estudos Jurídicos (IBEJ)',
            year: '2023',
            hours: '60 horas'
        },
        {
            title: 'Direito Penal e Execução Penal',
            institution: 'Escola Superior de Advocacia (ESA)',
            year: '2022',
            hours: '40 horas'
        },
        {
            title: 'Direito do Trabalho e Processos Trabalhistas',
            institution: 'Associação dos Advogados de São Paulo',
            year: '2021',
            hours: '80 horas'
        },
        {
            title: 'Ética e Deontologia Jurídica',
            institution: 'Ordem dos Advogados do Brasil',
            year: '2020',
            hours: '20 horas'
        },
        {
            title: 'Mediação e Conciliação',
            institution: 'Centro de Formação de Conciliadores',
            year: '2019',
            hours: '40 horas'
        },
        {
            title: 'Direito Tributário e Planejamento Fiscal',
            institution: 'Instituto de Estudos Tributários (IET)',
            year: '2018',
            hours: '60 horas'
        }
    ];

    return (
        <section id="courses" className={styles.courses}>
            <div className="container">
                <h2 className="section-title">Cursos e Especializações</h2>
                <div className={styles.grid}>
                    {coursesData.map((course, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.cardIcon}>📚</div>
                            <h3 className={styles.courseTitle}>{course.title}</h3>
                            <p className={styles.institution}>{course.institution}</p>
                            <div className={styles.meta}>
                                <span className={styles.year}>{course.year}</span>
                                <span className={styles.hours}>{course.hours}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

