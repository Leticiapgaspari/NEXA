import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import logo from '../assets/img/logo-nexa-transparente.png';
import styles from './LandingPage.module.css';
import layout from '../styles/layout.module.css';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const profiles = [
    {
      icon: "⚙️",
      title: "Arquiteto de Sistemas",
      description: "Back-end Developer - cria a lógica por trás das aplicações",
      color: "#3b82f6"
    },
    {
      icon: "🎨",
      title: "Artesão da Experiência",
      description: "Front-end Developer - desenvolve interfaces bonitas e funcionais",
      color: "#8b5cf6"
    },
    {
      icon: "🛡️",
      title: "Guardião Cibernético",
      description: "Cybersecurity Analyst - protege sistemas e dados",
      color: "#ef4444"
    },
    {
      icon: "📊",
      title: "Cientista de Dados",
      description: "Data Scientist - extrai insights de grandes volumes de dados",
      color: "#10b981"
    },
    {
      icon: "🎯",
      title: "Estrategista de Produto",
      description: "Product Manager - lidera o desenvolvimento de produtos digitais",
      color: "#f59e0b"
    },
    {
      icon: "☁️",
      title: "Inovador em Nuvem",
      description: "Cloud/DevOps Engineer - constrói infraestrutura escalável",
      color: "#06b6d4"
    }
  ];

  return (
    <div className={styles.landingPage}>
      {/* HEADER */}
      <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <div>
          <div className={styles.navbarContent}>
            <div className={styles.logo}>
              <img src={logo} alt="NEXA" className={styles.logoImage} />             
              <span className={styles.logoDot}></span>
            </div>
            
            <nav className={`${styles.navMenu} ${layout.dNone} ${layout.dLgFlex}`}>
              <a href="#home" className={styles.navLink}>Home</a>
              <a href="#como-funciona" className={styles.navLink}>Como Funciona</a>
              <a href="#perfis" className={styles.navLink}>Perfis</a>
              <a href="#contato" className={styles.navLink}>Contato</a>
            </nav>

            <Link to="/questionario">
              <button className={styles.btnCta}>Começar Agora</button>
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className={styles.hero} id="home">
        <div className={styles.heroBackground}>
          <div className={styles.gridOverlay}></div>
          <div className={`${styles.gradientOrb} ${styles.orb1}`}></div>
          <div className={`${styles.gradientOrb} ${styles.orb2}`}></div>
        </div>
        
        <div className={layout.container}>
          <div className={`${layout.row} ${layout.alignItemsCenter} ${layout.minVh100}`}>
            <div className={layout.colLg6}>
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
                      <span className={styles.arrow}>→</span>
                    </button>
                  </Link>
                  <button className={styles.btnSecondaryLarge}>
                    Ver Demonstração
                    <span>▶</span>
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
            </div>

            <div className={`${layout.colLg6} ${layout.dNone} ${layout.dLgBlock}`}>
              <div className={styles.heroVisual}>
                <div className={`${styles.floatingCard} ${styles.card1}`}>
                  <div className={styles.cardIcon}>⚙️</div>
                  <div className={styles.cardText}>Backend</div>
                </div>
                <div className={`${styles.floatingCard} ${styles.card2}`}>
                  <div className={styles.cardIcon}>🎨</div>
                  <div className={styles.cardText}>Frontend</div>
                </div>
                <div className={`${styles.floatingCard} ${styles.card3}`}>
                  <div className={styles.cardIcon}>🛡️</div>
                  <div className={styles.cardText}>Security</div>
                </div>
                <div className={`${styles.floatingCard} ${styles.card4}`}>
                  <div className={styles.cardIcon}>📊</div>
                  <div className={styles.cardText}>Data Science</div>
                </div>
                <div className={styles.centralCircle}>
                  <div className={styles.pulseRing}></div>
                  <div className={`${styles.pulseRing} ${styles.ring2}`}></div>
                  <span className={styles.centralText}>NEXA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className={styles.howItWorks} id="como-funciona">
        <div className={layout.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Como o NEXA funciona</h2>
            <p className={styles.sectionSubtitle}>Três passos simples para descobrir seu futuro em tech</p>
          </div>

          <div className={styles.stepsContainer}>
            <div className={styles.stepItem}>
              <div className={styles.stepNumber}>01</div>
              <div className={styles.stepContent}>
                <h3>Teste Personalizado</h3>
                <p>Responda 10 perguntas simples sobre sua personalidade e interesses profissionais</p>
              </div>
              <div className={styles.stepIcon}>📝</div>
            </div>

            <div className={styles.stepConnector}></div>

            <div className={styles.stepItem}>
              <div className={styles.stepNumber}>02</div>
              <div className={styles.stepContent}>
                <h3>Análise Inteligente</h3>
                <p>Nossa tecnologia identifica entre 6 perfis tech qual combina perfeitamente com você</p>
              </div>
              <div className={styles.stepIcon}>🧠</div>
            </div>

            <div className={styles.stepConnector}></div>

            <div className={styles.stepItem}>
              <div className={styles.stepNumber}>03</div>
              <div className={styles.stepContent}>
                <h3>Guia Completo</h3>
                <p>Receba um PDF personalizado com trilha de estudos e oportunidades de carreira</p>
              </div>
              <div className={styles.stepIcon}>📚</div>
            </div>
          </div>
        </div>
      </section>

      {/* PERFIS DISPONÍVEIS */}
      <section className={styles.profiles} id="perfis">
        <div className={layout.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Conheça os perfis que você pode descobrir</h2>
            <p className={styles.sectionSubtitle}>Seis carreiras promissoras em tecnologia esperando por você</p>
          </div>

          <div className={`${layout.row} ${layout.g4}`}>
            {profiles.map((profile, index) => (
              <div key={index} className={`${layout.colMd6} ${layout.colLg4}`}>
                <div className={styles.profileCard} style={{'--profile-color': profile.color}}>
                  <div className={styles.profileIconWrapper}>
                    <span className={styles.profileIcon}>{profile.icon}</span>
                  </div>
                  <h4 className={styles.profileTitle}>{profile.title}</h4>
                  <p className={styles.profileDescription}>{profile.description}</p>
                  <div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={styles.finalCta}>
        <div className={layout.container}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Pronto para descobrir seu futuro em tecnologia?</h2>
            <p className={styles.ctaSubtitle}>Junte-se a milhares de pessoas que encontraram sua carreira ideal com o NEXA</p>
            
            <Link to="/questionario">
              <button className={styles.btnCtaLarge}>
                Começar Agora - É Gratuito!
                <span className={styles.sparkle}>✨</span>
              </button>
            </Link>

            <div className={styles.guaranteeBadges}>
              <div className={styles.badgeItem}>
                <span className={styles.badgeIcon}>✓</span>
                <span>100% gratuito</span>
              </div>
              <div className={styles.badgeItem}>
                <span className={styles.badgeIcon}>✓</span>
                <span>Resultado imediato</span>
              </div>
              <div className={styles.badgeItem}>
                <span className={styles.badgeIcon}>✓</span>
                <span>Sem cadastro necessário</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer} id="contato">
        <div className={layout.container}>
          <div className={layout.row}>
            <div className={`${layout.colMd4} ${layout.mb4} ${layout.mbMd0}`}>
              <div className={styles.footerBrand}>
                <div className={styles.logo}>
                  <img src={logo} alt="NEXA" className={styles.logoImageFooter} />
                  <span className={styles.logoDot}></span>
                </div>
                <p className={styles.footerDescription}>
                  Sua plataforma de descoberta de carreiras em tecnologia
                </p>
              </div>
            </div>

            <div className={`${layout.colMd4} ${layout.mb4} ${layout.mbMd0}`}>
              <h6 className={styles.footerTitle}>Links Rápidos</h6>
              <ul className={styles.footerLinks}>
                <li><a href="#home">Home</a></li>
                <li><a href="#como-funciona">Como Funciona</a></li>
                <li><a href="#perfis">Perfis</a></li>
                <li><Link to="/questionario">Fazer Teste</Link></li>
              </ul>
            </div>

            <div className={layout.colMd4}>
              <h6 className={styles.footerTitle}>Contato</h6>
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
        </div>
      </footer>
    </div>
  );
}
