# TODO - Melhorias de Responsividade para Mobile e Tablet

## Análise do Projeto
O projeto já possui algumas regras de responsividade, mas precisa de melhorias significativas para oferecer uma experiência otimizada em dispositivos móveis e tablets.

## Problemas Identificados
1. **Breakpoints inconsistentes** - Alguns componentes usam 768px, outros 600px, 480px
2. **Falta de breakpoint para tablet** (768px - 1024px)
3. **Padding e espaçamento** muito grandes para telas menores
4. **Tamanhos de fonte** não otimizados para mobile
5. **Alvos de toque** muito pequenos para dispositivos tácteis
6. **Grid layouts** precisam de ajustes específicos

## Plano de Execução

### Fase 1: main.css - Variáveis e Base
- [x] 1.1 Adicionar breakpoint para tablet (1024px, 900px)
- [x] 1.2 Ajustar variáveis de espaçamento para mobile
- [x] 1.3 Melhorar tipografia responsiva base

### Fase 2: HeaderComponent
- [x] 2.1 Ajustar padding e altura do header para tablet
- [x] 2.2 Melhorar tamanho da logo para mobile
- [x] 2.3 Aumentar área de toque do menu mobile

### Fase 3: HeroSection
- [x] 3.1 Ajustar padding para tablet
- [x] 3.2 Reduzir tamanho de título para tablet e mobile
- [x] 3.3 Melhorar espaçamento dos botões
- [x] 3.4 Ocultar features em mobile se necessário

### Fase 4: AboutSection
- [x] 4.1 Ajustar grid para tablet
- [x] 4.2 Melhorar layout da imagem
- [x] 4.3 Reduzir tamanho dos números de valores

### Fase 5: AcademicSection
- [x] 5.1 Melhorar layout da timeline para tablet
- [x] 5.2 Ajustar tamanho dos cards

### Fase 6: CoursesSection
- [x] 6.1 Melhorar grid para tablet (2 colunas já ok)
- [x] 6.2 Ajustar padding interno dos cards

### Fase 7: PracticeAreasSection
- [x] 7.1 Ajustar grid para tablet
- [x] 7.2 Melhorar padding interno

### Fase 8: ScheduleSection
- [x] 8.1 Ajustar layout para tablet
- [x] 8.2 Melhorar legibilidade da tabela em mobile

### Fase 9: LocationSection
- [x] 9.1 Ajustar grid para tablet
- [x] 9.2 Melhorar altura do mapa

### Fase 10: ContactSection
- [x] 10.1 Ajustar layout para tablet
- [x] 10.2 Melhorar campos do formulário

### Fase 11: FooterComponent
- [x] 11.1 Ajustar grid para tablet
- [x] 11.2 Melhorar layout em mobile

## Files to Edit
1. src/main.css
2. src/components/HeaderComponent/index.module.css
3. src/components/HeroSection/index.module.css
4. src/components/AboutSection/index.module.css
5. src/components/AcademicSection/index.module.css
6. src/components/CoursesSection/index.module.css
7. src/components/PracticeAreasSection/index.module.css
8. src/components/ScheduleSection/index.module.css
9. src/components/LocationSection/index.module.css
10. src/components/ContactSection/index.module.css
11. src/components/FooterComponent/index.module.css

## Follow-up Steps
- Testar visualmente em diferentes tamanhos de tela
- Verificar se todos os elementos são clicáveis em touch
- Validar que o menu mobile funciona corretamente
- Garantir que não há overflow horizontal

