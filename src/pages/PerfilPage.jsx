import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Check, Star, Download, Clock, BookOpen, MonitorPlay,
  Globe, Wrench, Users, ChevronRight,
} from 'lucide-react';
import Container from '../components/Container/Container';
import Backdrop from '../components/Backdrop/Backdrop';
import { profiles } from '../data/profiles';
import styles from './PerfilPage.module.css';

const SALARY_LABELS = {
  internship: 'Estágio',
  junior: 'Júnior',
  mid: 'Pleno (2-4 anos)',
  senior: 'Sênior',
};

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
        <Container className={styles.notFound}>
          <h1>Perfil não encontrado</h1>
          <p>O perfil que você está procurando não existe.</p>
          <Link to="/" className={styles.btnSecondary}>
            Voltar ao início
          </Link>
        </Container>
      </div>
    );
  }

  const ProfileIcon = profile.icon;
  const hasPdf = profile.pdf && profile.pdf !== '#';

  return (
    <div className={styles.profilePage} style={{ '--profile-color': profile.color }}>
      <Backdrop glows={[{ color: profile.color }]} />

      <Container className={styles.content}>
        <Link to="/" className={styles.backLink}>
          <ArrowLeft size={18} aria-hidden="true" />
          Voltar ao início
        </Link>

        <div className={styles.resultHeader}>
          <div className={styles.resultBadge}>Seu Resultado</div>
          <div className={styles.profileIconLarge}>
            {ProfileIcon && <ProfileIcon size={48} aria-hidden="true" />}
          </div>
          <h1 className={styles.profileTitle}>{profile.title || 'Perfil Profissional'}</h1>
          <p className={styles.profileSubtitle}>{profile.subtitle || 'Desenvolvedor'}</p>

          <div className={styles.welcomeSection}>
            <h2>{safeGet(profile, 'welcome.title', 'Parabéns!')}</h2>
            <p className={styles.welcomeDescription}>{safeGet(profile, 'welcome.description', 'Seu perfil foi identificado com sucesso.')}</p>
            <div className={styles.superpowerBox}>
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
                <li key={index}><span className={styles.bullet} aria-hidden="true" />{task}</li>
              ))}
            </ul>
          </div>

          <div className={styles.grid2}>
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

            <div className={styles.contentCard}>
              <h3>Habilidades Comportamentais</h3>
              <ul className={styles.characteristicsList}>
                {safeMap(profile.behavioralSkills).map((skill, index) => (
                  <li key={index}>
                    <span className={styles.checkIcon} aria-hidden="true"><Check size={14} /></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.contentCard}>
            <h3>Por que essa área é incrível?</h3>
            <ul className={styles.amazingList}>
              {safeMap(profile.whyAmazing).map((reason, index) => (
                <li key={index}><Star size={20} className={styles.listIcon} aria-hidden="true" />{reason}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${styles.profileSection} ${styles.ctaDownload}`}>
          <h2 className={styles.sectionTitle}>Sua Trilha de Imersão Básica (4 Semanas)</h2>
          <p>Baixe o guia completo com a trilha detalhada de estudos para os próximos 30 dias</p>

          <a
            href={profile.pdf}
            download={`trilha-${id}.pdf`}
            className={styles.btnDownload}
            onClick={(e) => {
              if (!hasPdf) {
                e.preventDefault();
                alert(`A trilha para ${profile.title} estará disponível em breve!`);
              }
            }}
          >
            <Download size={20} aria-hidden="true" />
            Baixar Trilha Completa (PDF)
          </a>

          {!hasPdf && (
            <p className={styles.pdfSoon}>
              <Clock size={16} aria-hidden="true" />
              A trilha para {profile.title} estará disponível em breve!
            </p>
          )}
        </section>

        <section className={styles.profileSection}>
          <h2 className={styles.sectionTitle}>Navegando pela Educação Formal</h2>

          <div className={styles.grid2}>
            {[
              ['Graduações Recomendadas', 'education.graduations'],
              ['Certificações de Mercado', 'education.certifications'],
              ['Cursos Técnicos & Profissionalizantes', 'education.courses'],
              ['Bootcamps Intensivos', 'education.bootcamps'],
            ].map(([title, path]) => (
              <div key={path} className={styles.contentCard}>
                <h3>{title}</h3>
                <ul className={styles.educationList}>
                  {safeMap(safeGet(profile, path)).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.profileSection}>
          <h2 className={styles.sectionTitle}>O Mercado e a Carreira</h2>

          <div className={styles.contentCard}>
            <h3>Quem contrata profissionais dessa área:</h3>
            <div className={styles.companiesGrid}>
              {safeMap(safeGet(profile, 'market.whoHires')).map((company, index) => (
                <div key={index} className={styles.companyTag}>
                  {company}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.grid12}>
            <div className={`${styles.contentCard} ${styles.salaryCard}`}>
              <h3>Cargos de Entrada</h3>
              <ul className={styles.educationList}>
                {safeMap(safeGet(profile, 'market.entryCareers')).map((career, index) => (
                  <li key={index}>{career}</li>
                ))}
              </ul>
            </div>

            <div className={`${styles.contentCard} ${styles.salaryCard}`}>
              <h3>Faixa Salarial de Entrada (Brasil 2024)</h3>
              <div className={styles.salaryRanges}>
                {safeObjectEntries(safeGet(profile, 'market.salary', {})).map(([level, range]) => (
                  <div key={level} className={styles.salaryItem}>
                    <span className={styles.salaryLevel}>{SALARY_LABELS[level] || level}</span>
                    <span className={styles.salaryRange}>{range}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.contentCard}>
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

          <div className={styles.grid2}>
            {[
              ['Livros Fundamentais', BookOpen, safeGet(profile, 'resources.books')],
              ['Canais do YouTube', MonitorPlay, safeGet(profile, 'resources.youtube')],
              ['Blogs e Fóruns', Globe,
                safeGet(profile, 'resources.blogs') ||
                safeGet(profile, 'resources.platforms') ||
                safeGet(profile, 'resources.newsletters')],
              ['Ferramentas Essenciais', Wrench, safeGet(profile, 'resources.tools')],
            ].map(([title, Icon, items]) => (
              <div key={title} className={styles.contentCard}>
                <h3 className={styles.iconTitle}>
                  <Icon size={20} aria-hidden="true" />
                  {title}
                </h3>
                <ul className={styles.resourcesList}>
                  {safeMap(items).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.profileSection}>
          <h2 className={styles.sectionTitle}>Próximos Passos na Sua Jornada</h2>

          <div className={styles.contentCard}>
            <h3>Após dominar o básico, explore:</h3>
            <ul className={styles.nextStepsList}>
              {safeMap(safeGet(profile, 'nextSteps.advanced')).map((step, index) => (
                <li key={index}><ChevronRight size={18} className={styles.listIcon} aria-hidden="true" />{step}</li>
              ))}
            </ul>
          </div>

          {safeGet(profile, 'nextSteps.specializations') && (
            <div className={styles.contentCard}>
              <h3>Especializações Possíveis:</h3>
              <div className={styles.specializationsGrid}>
                {safeMap(safeGet(profile, 'nextSteps.specializations')).map((spec, index) => (
                  <div key={index} className={styles.specializationCard}>
                    {spec}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={styles.contentCard}>
            <h3>Comunidades para se conectar:</h3>
            <ul className={styles.communitiesList}>
              {safeMap(safeGet(profile, 'nextSteps.communities')).map((community, index) => (
                <li key={index}><Users size={18} className={styles.listIcon} aria-hidden="true" />{community}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.quoteSection}>
          <p className={styles.quoteText}>{profile.quote || 'Sua jornada na tecnologia começa aqui. Aproveite cada passo!'}</p>
          <div className={styles.quoteAuthor}>Equipe NEXA</div>
          <div className={styles.quoteContact}>www.nexatech.com | contato@nexatech.com</div>
        </section>

        <div className={styles.ctaSection}>
          <h2>Pronto para começar sua jornada?</h2>
          <p>Compartilhe seu resultado e inspire outras pessoas a descobrirem seus perfis!</p>
          <div className={styles.shareButtons}>
            <button className={styles.btnShare}>
              Compartilhar no LinkedIn
            </button>
            <button className={styles.btnShare}>
              Compartilhar no Twitter
            </button>
            <Link to="/questionario" className={styles.btnSecondary}>
              Refazer o Teste
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
