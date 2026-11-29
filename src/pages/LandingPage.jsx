import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  ArrowRight, ArrowDown, Check, ClipboardList, BrainCircuit, FileDown,
  Server, Palette, ShieldCheck, ChartColumn, Github, Linkedin,
} from 'lucide-react';
import Container from '../components/Container/Container';
import NexaLogo from '../components/NexaLogo/NexaLogo';
import Backdrop from '../components/Backdrop/Backdrop';
import ProfilePreview from '../components/ProfilePreview/ProfilePreview';
import { profiles as profileData } from '../data/profiles';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import styles from './LandingPage.module.css';

const profileCards = [
  { id: 'arquiteto-sistemas', title: 'Arquiteto de Sistemas', description: 'Cria a lógica, as APIs e os bancos de dados por trás das aplicações.' },
  { id: 'artesao-experiencia', title: 'Artesão da Experiência', description: 'Desenvolve interfaces bonitas, acessíveis e funcionais.' },
  { id: 'guardiao-cibernetico', title: 'Guardião Cibernético', description: 'Protege sistemas e dados contra falhas e ataques.' },
  { id: 'cientista-dados', title: 'Cientista de Dados', description: 'Extrai insights e previsões de grandes volumes de dados.' },
  { id: 'estrategista-produto', title: 'Estrategista de Produto', description: 'Lidera a visão e o desenvolvimento de produtos digitais.' },
  { id: 'inovador-nuvem', title: 'Inovador em Nuvem', description: 'Constrói e automatiza infraestrutura escalável na nuvem.' },
];

const steps = [
  {
    title: 'Responda ao teste',
    text: '10 perguntas rápidas sobre como você pensa, o que te motiva e como gosta de trabalhar.',
    icon: ClipboardList,
  },
  {
    title: 'Descubra seu perfil',
    text: 'Suas respostas são comparadas com 6 perfis de carreira em tecnologia para encontrar o que mais combina com você.',
    icon: BrainCircuit,
  },
  {
    title: 'Baixe sua trilha',
    text: 'Receba uma trilha de estudos em PDF com o que aprender nas primeiras semanas e onde buscar oportunidades.',
    icon: FileDown,
  },
];

const stats = [
  { value: '10', label: 'perguntas' },
  { value: '6', label: 'perfis de carreira' },
  { value: 'PDF', label: 'trilha de estudos' },
];

const orbitChips = [
  { label: 'Backend', icon: Server },
  { label: 'Frontend', icon: Palette },
  { label: 'Security', icon: ShieldCheck },
  { label: 'Data Science', icon: ChartColumn },
];

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Leticiapgaspari', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/let%C3%ADcia-gaspari-48a216353', icon: Linkedin },
];

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [previewId, setPreviewId] = useState(null);
  const year = new Date().getFullYear();
  useDocumentTitle(null);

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
            <a href="#como-funciona" className={styles.navLink}>Como funciona</a>
            <a href="#perfis" className={styles.navLink}>Perfis</a>
            <a href="#contato" className={styles.navLink}>Contato</a>
          </nav>

          <Link to="/questionario" className={`${styles.btn} ${styles.btnPrimary} ${styles.btnSmall}`}>
            Começar agora
          </Link>
        </Container>
      </header>

      {/* HERO */}
      <section className={styles.hero} id="home">
        <Backdrop glows={[{ color: 'var(--color-accent)' }, { color: '#3b82f6' }]} />

        <Container className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <p className={styles.badge}>Teste vocacional para tecnologia</p>
            <h1 className={styles.heroTitle}>
              Descubra sua carreira em <span className={styles.highlight}>tecnologia</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Responda a um teste rápido, descubra qual dos 6 perfis tech combina com você e
              receba uma trilha de estudos para dar o primeiro passo.
            </p>

            <div className={styles.ctaButtons}>
              <Link to="/questionario" className={`${styles.btn} ${styles.btnPrimary}`}>
                Fazer teste gratuito
                <ArrowRight size={20} className={styles.arrow} aria-hidden="true" />
              </Link>
              <a href="#perfis" className={`${styles.btn} ${styles.btnSecondary}`}>
                Ver perfis
                <ArrowDown size={18} aria-hidden="true" />
              </a>
            </div>

            <dl className={styles.stats}>
              {stats.map(({ value, label }) => (
                <div key={label} className={styles.statItem}>
                  <dt className={styles.statLabel}>{label}</dt>
                  <dd className={styles.statNumber}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.orbit}>
              <div className={styles.centralCircle}>
                <span className={styles.pulseRing}></span>
                <span className={`${styles.pulseRing} ${styles.ring2}`}></span>
                <span className={styles.centralText}>NEXA</span>
              </div>
              {orbitChips.map(({ label, icon: Icon }, i) => (
                <div key={label} className={`${styles.chipSlot} ${styles[`slot${i + 1}`]}`}>
                  <div className={styles.chip}>
                    <Icon size={20} className={styles.chipIcon} />
                    <span>{label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* COMO FUNCIONA */}
      <section className={styles.section} id="como-funciona">
        <Container>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Como o NEXA funciona</h2>
            <p className={styles.sectionSubtitle}>Três passos para descobrir por onde começar em tecnologia</p>
          </div>

          <ol className={styles.steps}>
            {steps.map(({ title, text, icon: Icon }, i) => (
              <li key={title} className={styles.stepCard}>
                <div className={styles.stepTop}>
                  <span className={styles.stepIcon} aria-hidden="true">
                    <Icon size={24} />
                  </span>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className={styles.stepTitle}>{title}</h3>
                <p className={styles.stepText}>{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* PERFIS */}
      <section className={`${styles.section} ${styles.profiles}`} id="perfis">
        <Container>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Conheça os 6 perfis</h2>
            <p className={styles.sectionSubtitle}>Clique em um perfil para ver uma prévia</p>
          </div>

          <ul className={styles.profilesGrid}>
            {profileCards.map(({ id, title, description }) => {
              const { icon: Icon, color, subtitle } = profileData[id];
              return (
                <li key={id} className={styles.profileCard} style={{ '--profile-color': color }}>
                  <div className={styles.profileHeader}>
                    <span className={styles.profileIcon} aria-hidden="true">
                      <Icon size={24} />
                    </span>
                    <div>
                      <h3 className={styles.profileTitle}>
                        <button
                          type="button"
                          className={styles.profileButton}
                          onClick={() => setPreviewId(id)}
                          aria-haspopup="dialog"
                        >
                          {title}
                        </button>
                      </h3>
                      <p className={styles.profileRole}>{subtitle}</p>
                    </div>
                  </div>
                  <p className={styles.profileDescription}>{description}</p>
                  <span className={styles.profileMore} aria-hidden="true">
                    Ver prévia
                    <ArrowRight size={16} />
                  </span>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* CTA FINAL */}
      <section className={`${styles.section} ${styles.finalCta}`}>
        <Container>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Pronto para descobrir seu perfil?</h2>
            <p className={styles.ctaSubtitle}>
              São 10 perguntas. No final, você recebe seu perfil e uma trilha de estudos em PDF.
            </p>

            <Link to="/questionario" className={`${styles.btn} ${styles.btnPrimary}`}>
              Fazer teste gratuito
              <ArrowRight size={20} className={styles.arrow} aria-hidden="true" />
            </Link>

            <ul className={styles.guaranteeBadges}>
              {['Gratuito', 'Resultado imediato', 'Sem cadastro'].map((item) => (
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
            <div>
              <NexaLogo size="md" />
              <p className={styles.footerDescription}>
                Teste vocacional para quem quer começar uma carreira em tecnologia.
              </p>
            </div>

            <nav aria-label="Links do rodapé">
              <h2 className={styles.footerTitle}>Navegação</h2>
              <ul className={styles.footerLinks}>
                <li><a href="#como-funciona">Como funciona</a></li>
                <li><a href="#perfis">Perfis</a></li>
                <li><Link to="/questionario">Fazer o teste</Link></li>
              </ul>
            </nav>

            <div>
              <h2 className={styles.footerTitle}>Contato</h2>
              <ul className={styles.socialLinks}>
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a href={href} className={styles.socialLink} target="_blank" rel="noopener noreferrer">
                      <Icon size={18} aria-hidden="true" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p>&copy; {year} NEXA · Desenvolvido por Letícia Gaspari</p>
          </div>
        </Container>
      </footer>

      <ProfilePreview
        profile={previewId ? profileData[previewId] : null}
        onClose={() => setPreviewId(null)}
      />
    </div>
  );
}
