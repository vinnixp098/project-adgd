import styles from './index.module.css';

export const LocationSection = () => {
    return (
        <section id="location" className={styles.location}>
            <div className="container">
                <h2 className="section-title">Localização</h2>
                <div className={styles.content}>
                    <div className={styles.info}>
                        <h3>Nosso Escritório</h3>
                        <p className={styles.address}>
                            <span className={styles.icon}>📍</span>
                            Av. Paulista, 1000 - Conj. 50<br />
                            Bela Vista - São Paulo/SP<br />
                            CEP: 01310-100
                        </p>
                        <div className={styles.details}>
                            <div className={styles.detailItem}>
                                <span className={styles.detailIcon}>🏢</span>
                                <div>
                                    <strong>Edifício</strong>
                                    <span>Tower One - 50º Andar</span>
                                </div>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailIcon}>🚇</span>
                                <div>
                                    <strong>Metrô mais próximo</strong>
                                    <span>Estação Brigadeiro (Linha 2-Verde)</span>
                                </div>
                            </div>
                            <div className={styles.detailItem}>
                                <span className={styles.detailIcon}>🅿️</span>
                                <div>
                                    <strong>Estacionamento</strong>
                                    <span>Estacionamento conveniado no local</span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.transport}>
                            <h4>Como Chegar</h4>
                            <ul>
                                <li>📌 A 5 minutos da Estação Brigadeiro</li>
                                <li>📌 Fácil acesso pela Av. Paulista</li>
                                <li>📌 Prédio com segurança 24h</li>
                            </ul>
                        </div>
                    </div>
                    <div className={styles.mapContainer}>
                        <div className={styles.mapPlaceholder}>
                            <div className={styles.mapIcon}>🗺️</div>
                            <p>Google Maps</p>
                            <span>Av. Paulista, 1000 - São Paulo, SP</span>
                            <a 
                                href="https://www.google.com/maps/place/Av.+Paulista,+1000+-+Bela+Vista,+São+Paulo+-+SP/@-23.5614,-46.6459,17z" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className={styles.mapLink}
                            >
                                Abrir no Google Maps →
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

