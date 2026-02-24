import styles from './index.module.css';

export const ScheduleSection = () => {
    const scheduleData = [
        { day: 'Segunda-feira', morning: '09:00 - 12:00', afternoon: '14:00 - 18:00', status: 'open' },
        { day: 'Terça-feira', morning: '09:00 - 12:00', afternoon: '14:00 - 18:00', status: 'open' },
        { day: 'Quarta-feira', morning: '09:00 - 12:00', afternoon: '14:00 - 18:00', status: 'open' },
        { day: 'Quinta-feira', morning: '09:00 - 12:00', afternoon: '14:00 - 18:00', status: 'open' },
        { day: 'Sexta-feira', morning: '09:00 - 12:00', afternoon: '14:00 - 17:00', status: 'open' },
        { day: 'Sábado', morning: '09:00 - 12:00', afternoon: '---', status: 'by-appointment' },
        { day: 'Domingo', morning: '---', afternoon: '---', status: 'closed' }
    ];

    return (
        <section id="schedule" className={styles.schedule}>
            <div className="container">
                <h2 className="section-title">Horário de Atendimento</h2>
                <div className={styles.content}>
                    <div className={styles.infoCard}>
                        <div className={styles.infoIcon}>🕐</div>
                        <h3>Agende sua Consulta</h3>
                        <p>
                            Nosso escritório está disponível para atender suas necessidades jurídicas 
                            de segunda a sexta-feira. Agende sua consulta prévia por telefone ou 
                            através do formulário de contato.
                        </p>
                        <div className={styles.contactInfo}>
                            <div className={styles.contactItem}>
                                <span className={styles.contactIcon}>📞</span>
                                <span>(11) 99999-9999</span>
                            </div>
                            <div className={styles.contactItem}>
                                <span className={styles.contactIcon}>📧</span>
                                <span>contato@renisonmuniz.adv.br</span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.scheduleTable}>
                        <div className={styles.tableHeader}>
                            <span>Dia</span>
                            <span>Manhã</span>
                            <span>Tarde</span>
                        </div>
                        {scheduleData.map((item, index) => (
                            <div 
                                key={index} 
                                className={`${styles.tableRow} ${styles[item.status]}`}
                            >
                                <span className={styles.day}>{item.day}</span>
                                <span className={styles.time}>{item.morning}</span>
                                <span className={styles.time}>{item.afternoon}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className={styles.legend}>
                    <div className={styles.legendItem}>
                        <span className={`${styles.legendDot} ${styles.open}`}></span>
                        <span>Horário normal</span>
                    </div>
                    <div className={styles.legendItem}>
                        <span className={`${styles.legendDot} ${styles.appointment}`}></span>
                        <span>Apenas com agendamento</span>
                    </div>
                    <div className={styles.legendItem}>
                        <span className={`${styles.legendDot} ${styles.closed}`}></span>
                        <span>Fechado</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

