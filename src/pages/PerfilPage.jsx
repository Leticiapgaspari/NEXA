import { Link, useParams } from 'react-router-dom';
import { profiles } from '../data/profiles';
import styles from './PerfilPage.module.css';
import layout from '../styles/layout.module.css';

export default function PerfilPage() {
  const { id } = useParams();
  const profile = profiles[id];

  // Safe data access functions
  const safeMap = (array, fallback = []) => {
    return Array.isArray(array) ? array : fallback;
  };

  const safeObjectEntries = (obj, fallback = []) => {
    return obj && typeof obj === 'object' ? Object.entries(obj) : fallback;
  };

  const safeGet = (obj, path, fallback = '') => {
    try {
      return path.split('.').reduce((current, key) => current?.[key], obj) || fallback;
    } catch {
      return fallback;
    }
  };

  if (!profile) {
    return (
      <div className={styles.profilePage}>
        <div className={layout.container} style={{ textAlign: 'center', padding: '100px 20px' }}>
          <h1>Perfil não encontrado</h1>
          <p>O perfil que você está procurando não existe.</p>
          <Link to="/">
            <button  style={{ marginTop: '20px' }}>
              Voltar ao início
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    
    <div className={styles.profilePage}>
      <div className={styles.profileBackground}>
        <div className={styles.gridOverlay}></div>
        <div className={styles.gradientOrb} style={{ background: profile.color || '#3b82f6' }}></div>
      </div>

      <div className={layout.container}>
        <Link to="/" className={styles.backLink}>
          ← Voltar ao início
        </Link>

        <div className={styles.resultHeader}>
          <div className={styles.resultBadge}>Seu Resultado</div>
          <div className={styles.profileIconLarge} style={{ background: profile.color || '#3b82f6' }}>
            {profile.icon || '⚙️'}
          </div>
          <h1 className={styles.profileTitle}>{profile.title || 'Perfil Profissional'}</h1>
          <p className={styles.profileSubtitle}>{profile.subtitle || 'Desenvolvedor'}</p>
          
          <div className={styles.welcomeSection}>
            <h2>{safeGet(profile, 'welcome.title', 'Parabéns!')}</h2>
            <p className={styles.welcomeDescription}>{safeGet(profile, 'welcome.description', 'Seu perfil foi identificado com sucesso.')}</p>
            <div className={styles.superpowerBox} style={{ borderColor: profile.color || '#3b82f6' }}>
              <strong>Seu superpoder:</strong> {safeGet(profile, 'welcome.superpower', 'Habilidade única em resolver problemas complexos.')}
            </div>
          </div>
        </div>

        <section className={styles.profileSection}>
          <h2 className={styles.sectionTitle}>Este é o Seu Mundo</h2>
          
          <div className={styles.contentCard}>
            <h3>O que você vai fazer no dia a dia:</h3>
            <ul className={styles.tasksList}>
              {safeMap(profile.dailyTasks).map((task, index) => (
                <li key={index}><span className={styles.bullet}>•</span>{task}</li>
              ))}
            </ul>
          </div>

          <div className={`${layout.row} ${layout.g4} ${layout.mt4}`}>
            <div className={layout.colLg6}>
              <div className={styles.contentCard}>
                <h3>Habilidades Técnicas Essenciais</h3>
                <div className={styles.skillsBreakdown}>
                  {safeObjectEntries(profile.technicalSkills).map(([category, skills]) => (
                    <div key={category} className={styles.skillCategory}>
                      <strong className={styles.skillCategoryTitle}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}:
                      </strong>
                      <p>
                        {Array.isArray(skills) 
                          ? skills.join(', ') 
                          : typeof skills === 'string' 
                            ? skills 
                            : JSON.stringify(skills)
                        }
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={layout.colLg6}>
              <div className={styles.contentCard}>
                <h3>Habilidades Comportamentais</h3>
                <ul className={styles.characteristicsList}>
                  {safeMap(profile.behavioralSkills).map((skill, index) => (
                    <li key={index}>
                      <span className={styles.checkIcon} style={{ color: profile.color || '#3b82f6' }}>✓</span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className={`${styles.contentCard} ${styles.spaced}`}>
            <h3>Por que essa área é incrível?</h3>
            <ul className={styles.amazingList}>
              {safeMap(profile.whyAmazing).map((reason, index) => (
                <li key={index}><span className={styles.starIcon}>⭐</span>{reason}</li>
              ))}
            </ul>
          </div>
        </section>

<section className={`${styles.profileSection} ${styles.ctaDownload}`}>
  <h2 className={styles.sectionTitle}>Sua Trilha de Imersão Básica (4 Semanas)</h2>
  <p>Baixe o guia completo com a trilha detalhada de estudos para os próximos 30 dias</p>
  
  {/* Botão de Download do PDF CORRIGIDO */}
  <a 
    href={profile.pdf} 
    download={`trilha-${id}.pdf`}
    className={styles.btnDownload} 
    style={{ 
      background: profile.color || '#3b82f6',
      textDecoration: 'none',
      display: 'inline-block'
    }}
    onClick={(e) => {
      // Verificar se o PDF existe
      if (!profile.pdf || profile.pdf === '#') {
        e.preventDefault();
        alert(`A trilha para ${profile.title} estará disponível em breve!`);
        return;
      }
      
      // Tracking opcional
      console.log(`Download iniciado: ${profile.title}`);
      console.log(`PDF: ${profile.pdf}`);
    }}
  >
    📥 Baixar Trilha Completa (PDF)
  </a>
  
  {/* Mensagem se PDF não estiver disponível */}
  {(!profile.pdf || profile.pdf === '#') && (
    <div style={{ 
      marginTop: '10px', 
      color: '#666', 
      fontSize: '0.9rem',
      fontStyle: 'italic'
    }}>
      ⏳ A trilha para {profile.title} estará disponível em breve!
    </div>
  )}
</section> 

        <section className={styles.profileSection}>
          <h2 className={styles.sectionTitle}>Navegando pela Educação Formal</h2>
          
          <div className={`${layout.row} ${layout.g4}`}>
            <div className={layout.colLg6}>
              <div className={styles.contentCard}>
                <h3>Graduações Recomendadas</h3>
                <ul className={styles.educationList}>
                  {safeMap(safeGet(profile, 'education.graduations')).map((grad, index) => (
                    <li key={index}>{grad}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={layout.colLg6}>
              <div className={styles.contentCard}>
                <h3>Certificações de Mercado</h3>
                <ul className={styles.educationList}>
                  {safeMap(safeGet(profile, 'education.certifications')).map((cert, index) => (
                    <li key={index}>{cert}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={layout.colLg6}>
              <div className={styles.contentCard}>
                <h3>Cursos Técnicos & Profissionalizantes</h3>
                <ul className={styles.educationList}>
                  {safeMap(safeGet(profile, 'education.courses')).map((course, index) => (
                    <li key={index}>{course}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={layout.colLg6}>
              <div className={styles.contentCard}>
                <h3>Bootcamps Intensivos</h3>
                <ul className={styles.educationList}>
                  {safeMap(safeGet(profile, 'education.bootcamps')).map((bootcamp, index) => (
                    <li key={index}>{bootcamp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.profileSection}>
          <h2 className={styles.sectionTitle}>O Mercado e a Carreira</h2>
          
          <div className={styles.contentCard}>
            <h3>Quem contrata profissionais dessa área:</h3>
            <div className={styles.companiesGrid}>
              {safeMap(safeGet(profile, 'market.whoHires')).map((company, index) => (
                <div key={index} className={styles.companyTag} style={{ borderColor: profile.color || '#3b82f6' }}>
                  {company}
                </div>
              ))}
            </div>
          </div>

          <div className={`${layout.row} ${layout.g4} ${layout.mt4}`}>
            <div className={layout.colLg4}>
              <div className={`${styles.contentCard} ${styles.salaryCard}`}>
                <h3>Cargos de Entrada</h3>
                <ul>
                  {safeMap(safeGet(profile, 'market.entryCareers')).map((career, index) => (
                    <li key={index}>{career}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={layout.colLg8}>
              <div className={`${styles.contentCard} ${styles.salaryCard}`}>
                <h3>Faixa Salarial de Entrada (Brasil 2024)</h3>
                <div className={styles.salaryRanges}>
                  {safeObjectEntries(safeGet(profile, 'market.salary', {})).map(([level, range]) => (
                    <div key={level} className={styles.salaryItem}>
                      <span className={styles.salaryLevel}>
                        {level === 'internship' ? 'Estágio' : 
                         level === 'junior' ? 'Júnior' : 
                         level === 'mid' ? 'Pleno (2-4 anos)' : 
                         level === 'senior' ? 'Sênior' : level}
                      </span>
                      <span className={styles.salaryRange} style={{ color: profile.color || '#3b82f6' }}>
                        {range}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={`${styles.contentCard} ${styles.spaced}`}>
            <h3>Como se preparar para a primeira vaga:</h3>
            <ol className={styles.preparationList}>
              {safeMap(safeGet(profile, 'market.preparation')).map((prep, index) => (
                <li key={index}>{prep}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.profileSection}>
          <h2 className={styles.sectionTitle}>Recursos NEXA Recomendados</h2>
          
          <div className={`${layout.row} ${layout.g4}`}>
            <div className={layout.colLg6}>
              <div className={styles.contentCard}>
                <h3>📚 Livros Fundamentais</h3>
                <ul className={styles.resourcesList}>
                  {safeMap(safeGet(profile, 'resources.books')).map((book, index) => (
                    <li key={index}>{book}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={layout.colLg6}>
              <div className={styles.contentCard}>
                <h3>🎥 Canais do YouTube</h3>
                <ul className={styles.resourcesList}>
                  {safeMap(safeGet(profile, 'resources.youtube')).map((channel, index) => (
                    <li key={index}>{channel}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={layout.colLg6}>
              <div className={styles.contentCard}>
                <h3>🌐 Blogs e Fóruns</h3>
                <ul className={styles.resourcesList}>
                  {safeMap(
                    safeGet(profile, 'resources.blogs') || 
                    safeGet(profile, 'resources.platforms') || 
                    safeGet(profile, 'resources.newsletters')
                  ).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={layout.colLg6}>
              <div className={styles.contentCard}>
                <h3>🛠️ Ferramentas Essenciais</h3>
                <ul className={styles.resourcesList}>
                  {safeMap(safeGet(profile, 'resources.tools')).map((tool, index) => (
                    <li key={index}>{tool}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.profileSection}>
          <h2 className={styles.sectionTitle}>Próximos Passos na Sua Jornada</h2>
          
          <div className={styles.contentCard}>
            <h3>Após dominar o básico, explore:</h3>
            <ul className={styles.nextStepsList}>
              {safeMap(safeGet(profile, 'nextSteps.advanced')).map((step, index) => (
                <li key={index}><span className={styles.arrowIcon}>→</span>{step}</li>
              ))}
            </ul>
          </div>

          {safeGet(profile, 'nextSteps.specializations') && (
            <div className={`${styles.contentCard} ${styles.spaced}`}>
              <h3>Especializações Possíveis:</h3>
              <div className={styles.specializationsGrid}>
                {safeMap(safeGet(profile, 'nextSteps.specializations')).map((spec, index) => (
                  <div key={index} className={styles.specializationCard} style={{ borderLeftColor: profile.color || '#3b82f6' }}>
                    {spec}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={`${styles.contentCard} ${styles.spaced}`}>
            <h3>Comunidades para se conectar:</h3>
            <ul className={styles.communitiesList}>
              {safeMap(safeGet(profile, 'nextSteps.communities')).map((community, index) => (
                <li key={index}><span className={styles.communityIcon}>👥</span>{community}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.quoteSection} style={{ borderColor: profile.color || '#3b82f6' }}>
          
          <p className={styles.quoteText}>{profile.quote || 'Sua jornada na tecnologia começa aqui. Aproveite cada passo!'}</p>
          <div className={styles.quoteAuthor}>Equipe NEXA</div>
          <div className={styles.quoteContact}>www.nexatech.com | contato@nexatech.com</div>
        </section>

        <div className={styles.ctaSection}>
          <h2>Pronto para começar sua jornada?</h2>
          <p>Compartilhe seu resultado e inspire outras pessoas a descobrirem seus perfis!</p>
          <div className={styles.shareButtons}>
            <button className={styles.btnShare} style={{ background: profile.color || '#3b82f6' }}>
              Compartilhar no LinkedIn
            </button>
            <button className={styles.btnShare} style={{ background: profile.color || '#3b82f6' }}>
              Compartilhar no Twitter
            </button>
            <Link to="/questionario">
              <button className={`${styles.btnShare} ${styles.btnSecondary}`}>
                Refazer o Teste
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
