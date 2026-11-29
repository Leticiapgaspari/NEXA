import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  ArrowRight, Play, Check, ClipboardList, BrainCircuit, FileDown,
  Server, Palette, ShieldCheck, ChartColumn,
} from 'lucide-react';
import Container from '../components/Container/Container';
import NexaLogo from '../components/NexaLogo/NexaLogo';
import Backdrop from '../components/Backdrop/Backdrop';
import { profiles as profileData } from '../data/profiles';
import styles from './LandingPage.module.css';

const profiles = [
  {
    id: 'arquiteto-sistemas',
    title: 'Arquiteto de Sistemas',
    description: 'Back-end Developer - cria a lógica por trás das aplicações',
  },
  {
    id: 'artesao-experiencia',
    title: 'Artesão da Experiência',
    description: 'Front-end Developer - desenvolve interfaces bonitas e funcionais',
  },
  {
    id: 'guardiao-cibernetico',
    title: 'Guardião Cibernético',
    description: 'Cybersecurity Analyst - protege sistemas e dados',
  },
  {
    id: 'cientista-dados',
    title: 'Cientista de Dados',
    description: 'Data Scientist - extrai insights de grandes volumes de dados',
  },
  {
    id: 'estrategista-produto',
    title: 'Estrategista de Produto',
    description: 'Product Manager - lidera o desenvolvimento de produtos digitais',
  },
  {
    id: 'inovador-nuvem',
    title: 'Inovador em Nuvem',
    description: 'Cloud/DevOps Engineer - constrói infraestrutura escalável',
  },
];

const steps = [
  {
    number: '01',
    title: 'Teste Personalizado',
    text: 'Responda 10 perguntas simples sobre sua personalidade e interesses profissionais',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Análise Inteligente',
    text: 'Nossa tecnologia identifica entre 6 perfis tech qual combina perfeitamente com você',
    icon: BrainCircuit,
  },
  {
    number: '03',
    title: 'Guia Completo',
    text: 'Receba um PDF personalizado com trilha de estudos e oportunidades de carreira',
    icon: FileDown,
  },
];

const floatingCards = [
  { label: 'Backend', icon: Server },
  { label: 'Frontend', icon: Palette },
  { label: 'Security', icon: ShieldCheck },
  { label: 'Data Science', icon: ChartColumn },
];

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={styles.landingPage}>
      {/* HEADER */}
      <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <Container className={styles.navbarContent}>
          <a href="#home" className={styles.brand} aria-label="NEXA, ir para o início">
            <NexaLogo size="md" />
          </a>

          <nav className={styles.navMenu} aria-label="Navegação principal">
            <a href="#home" className={styles.navLink}>Home</a>
            <a href="#como-funciona" className={styles.navLink}>Como Funciona</a>
            <a href="#perfis" className={styles.navLink}>Perfis</a>
            <a href="#contato" className={styles.navLink}>Contato</a>
          </nav>

          <Link to="/questionario">
            <button className={styles.btnCta}>Começar Agora</button>
          </Link>
        </Container>
      </header>

      {/* HERO SECTION */}
      <section className={styles.hero} id="home">
        <Backdrop glows={[{ color: 'var(--color-accent)' }, { color: '#3b82f6' }]} />

        <Container className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <div className={styles.badgeNew}>Novo teste inteligente</div>
            <h1 className={styles.heroTitle}>
              Descubra sua carreira em <span className={styles.highlight}>tecnologia</span>
            </h1>
            <p className={styles.heroSubtitle}>
              O NEXA identifica seu perfil tech ideal através de um teste inteligente e te guia para o sucesso na área certa
            </p>

            <div className={styles.ctaButtons}>
              <Link to="/questionario">
                <button className={styles.btnPrimaryLarge}>
                  Fazer Teste Gratuito
                  <ArrowRight size={20} className={styles.arrow} aria-hidden="true" />
                </button>
              </Link>
              <button className={styles.btnSecondaryLarge}>
                Ver Demonstração
                <Play size={18} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.stats}>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>95%</div>
                <div className={styles.statLabel}>Precisão nos resultados</div>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>10min</div>
                <div className={styles.statLabel}>Duração do teste</div>
              </div>
            </div>
          </div>

          <div className={styles.heroVisual} aria-hidden="true">
            {floatingCards.map(({ label, icon: Icon }, i) => (
              <div key={label} className={`${styles.floatingCard} ${styles[`card${i + 1}`]}`}>
                <Icon size={24} className={styles.cardIcon} />
                <span className={styles.cardText}>{label}</span>
              </div>
            ))}
            <div className={styles.centralCircle}>
              <div className={styles.pulseRing}></div>
              <div className={`${styles.pulseRing} ${styles.ring2}`}></div>
              <span className={styles.centralText}>NEXA</span>
            </div>
          </div>
        </Container>
      </section>

      {/* COMO FUNCIONA */}
      <section className={styles.section} id="como-funciona">
        <Container>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Como o NEXA funciona</h2>
            <p className={styles.sectionSubtitle}>Três passos simples para descobrir seu futuro em tech</p>
          </div>

          <div className={styles.stepsContainer}>
            {steps.map(({ number, title, text, icon: Icon }, i) => (
              <div key={number} className={styles.stepItem}>
                {i > 0 && (
                  <div className={styles.stepConnector} aria-hidden="true">
                    <ArrowRight size={20} />
                  </div>
                )}
                <div className={styles.stepNumber}>{number}</div>
                <div className={styles.stepContent}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <Icon size={32} className={styles.stepIcon} aria-hidden="true" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PERFIS DISPONÍVEIS */}
      <section className={`${styles.section} ${styles.profiles}`} id="perfis">
        <Container>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Conheça os perfis que você pode descobrir</h2>
            <p className={styles.sectionSubtitle}>Seis carreiras promissoras em tecnologia esperando por você</p>
          </div>

          <div className={styles.profilesGrid}>
            {profiles.map((profile) => {
              const { icon: Icon, color } = profileData[profile.id];
              return (
                <div key={profile.id} className={styles.profileCard} style={{ '--profile-color': color }}>
                  <div className={styles.profileIconWrapper}>
                    <Icon size={32} aria-hidden="true" />
                  </div>
                  <h3 className={styles.profileTitle}>{profile.title}</h3>
                  <p className={styles.profileDescription}>{profile.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA FINAL */}
      <section className={`${styles.section} ${styles.finalCta}`}>
        <Container>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Pronto para descobrir seu futuro em tecnologia?</h2>
            <p className={styles.ctaSubtitle}>Junte-se a milhares de pessoas que encontraram sua carreira ideal com o NEXA</p>

            <Link to="/questionario">
              <button className={styles.btnCtaLarge}>
                Começar Agora - É Gratuito!
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </Link>

            <ul className={styles.guaranteeBadges}>
              {['100% gratuito', 'Resultado imediato', 'Sem cadastro necessário'].map((item) => (
                <li key={item} className={styles.badgeItem}>
                  <Check size={18} className={styles.badgeIcon} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer} id="contato">
        <Container>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <NexaLogo size="md" />
              <p className={styles.footerDescription}>
                Sua plataforma de descoberta de carreiras em tecnologia
              </p>
            </div>

            <div>
              <h2 className={styles.footerTitle}>Links Rápidos</h2>
              <ul className={styles.footerLinks}>
                <li><a href="#home">Home</a></li>
                <li><a href="#como-funciona">Como Funciona</a></li>
                <li><a href="#perfis">Perfis</a></li>
                <li><Link to="/questionario">Fazer Teste</Link></li>
              </ul>
            </div>

            <div>
              <h2 className={styles.footerTitle}>Contato</h2>
              <p className={styles.footerContact}>contato@nexatech.com</p>
              <div className={styles.socialLinks}>
                <a href="#" className={styles.socialLink}>LinkedIn</a>
                <a href="#" className={styles.socialLink}>Instagram</a>
                <a href="#" className={styles.socialLink}>GitHub</a>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p>&copy; 2025 NEXA. Todos os direitos reservados.</p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
