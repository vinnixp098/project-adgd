import { useState } from 'react';
import styles from './index.module.css';

export const ContactSection = () => {
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        telefone: '',
        mensagem: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.nome.trim()) {
            newErrors.nome = 'Nome é obrigatório';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email é obrigatório';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        if (!formData.telefone.trim()) {
            newErrors.telefone = 'Telefone é obrigatório';
        } else if (!/^\(?[0-9]{2}\)?[0-9]{4,5}[0-9]{4}$/.test(formData.telefone.replace(/\D/g, ''))) {
            newErrors.telefone = 'Telefone inválido';
        }

        if (!formData.mensagem.trim()) {
            newErrors.mensagem = 'Mensagem é obrigatória';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            setIsSubmitting(true);
            
            // Simular envio
            setTimeout(() => {
                setIsSubmitting(false);
                setSubmitStatus('success');
                setFormData({ nome: '', email: '', telefone: '', mensagem: '' });
                
                // Limpar status após 5 segundos
                setTimeout(() => setSubmitStatus(null), 5000);
            }, 1500);
        }
    };

    return (
        <section id="contato" className={styles.contact}>
            <div className="container">
                <h2 className="section-title">Entre em Contato</h2>
                <p className={styles.subtitle}>
                    Preencha o formulário abaixo e retornaremos seu contato em até 24 horas
                </p>
                <div className={styles.content}>
                    <div className={styles.info}>
                        <div className={styles.infoItem}>
                            <span className={styles.icon}>📞</span>
                            <div>
                                <h4>Telefone</h4>
                                <p>(11) 99999-9999</p>
                                <p>(11) 3333-3333</p>
                            </div>
                        </div>
                        <div className={styles.infoItem}>
                            <span className={styles.icon}>📧</span>
                            <div>
                                <h4>Email</h4>
                                <p>contato@renisonmuniz.adv.br</p>
                            </div>
                        </div>
                        <div className={styles.infoItem}>
                            <span className={styles.icon}>🕐</span>
                            <div>
                                <h4>Atendimento</h4>
                                <p>Segunda a Sexta</p>
                                <p>09:00 às 18:00</p>
                            </div>
                        </div>
                        <div className={styles.infoItem}>
                            <span className={styles.icon}>💬</span>
                            <div>
                                <h4>WhatsApp</h4>
                                <p>(11) 99999-9999</p>
                            </div>
                        </div>
                    </div>
                    
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.formGroup}>
                            <label htmlFor="nome">Nome Completo *</label>
                            <input
                                type="text"
                                id="nome"
                                name="nome"
                                value={formData.nome}
                                onChange={handleChange}
                                className={errors.nome ? styles.error : ''}
                                placeholder="Seu nome completo"
                            />
                            {errors.nome && <span className={styles.errorMessage}>{errors.nome}</span>}
                        </div>
                        
                        <div className={styles.formRow}>
                            <div className={styles.formGroup}>
                                <label htmlFor="email">Email *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={errors.email ? styles.error : ''}
                                    placeholder="seu@email.com"
                                />
                                {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
                            </div>
                            
                            <div className={styles.formGroup}>
                                <label htmlFor="telefone">Telefone *</label>
                                <input
                                    type="tel"
                                    id="telefone"
                                    name="telefone"
                                    value={formData.telefone}
                                    onChange={handleChange}
                                    className={errors.telefone ? styles.error : ''}
                                    placeholder="(11) 99999-9999"
                                />
                                {errors.telefone && <span className={styles.errorMessage}>{errors.telefone}</span>}
                            </div>
                        </div>
                        
                        <div className={styles.formGroup}>
                            <label htmlFor="mensagem">Mensagem *</label>
                            <textarea
                                id="mensagem"
                                name="mensagem"
                                value={formData.mensagem}
                                onChange={handleChange}
                                className={errors.mensagem ? styles.error : ''}
                                placeholder="Descreva seu caso ou dúvida..."
                                rows="5"
                            ></textarea>
                            {errors.mensagem && <span className={styles.errorMessage}>{errors.mensagem}</span>}
                        </div>
                        
                        <button 
                            type="submit" 
                            className={styles.submitButton}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                        </button>

                        {submitStatus === 'success' && (
                            <div className={styles.successMessage}>
                                ✅ Mensagem enviada com sucesso! Retornaremos em breve.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

