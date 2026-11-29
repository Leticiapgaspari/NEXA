import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight, Check, Download, RotateCcw, Briefcase, Wrench, GraduationCap,
  TrendingUp, BookOpen, Linkedin, Link2, Sparkles, Share2, ClipboardList,
} from 'lucide-react';
import TopBar from '../components/TopBar/TopBar';
import Container from '../components/Container/Container';
import Backdrop from '../components/Backdrop/Backdrop';
import Tabs from '../components/Tabs/Tabs';
import ProfilePreview from '../components/ProfilePreview/ProfilePreview';
import { profiles } from '../data/profiles';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import styles from './PerfilPage.module.css';

// rótulos em português para as categorias de habilidades técnicas dos dados
const SKILL_LABELS = {
  languages: 'Linguagens', base: 'Base', frameworks: 'Frameworks', preprocessors: 'Pré-processadores',
  databases: 'Bancos de dados', apis: 'APIs', tools: 'Ferramentas', concepts: 'Conceitos',
  systems: 'Sistemas', networks: 'Redes', programming: 'Programação', scripting: 'Scripting',
  statistics: 'Estatística', ml: 'Machine Learning', visualization: 'Visualização',
  analytics: 'Análise de dados', methodologies: 'Metodologias', prototyping: 'Prototipação',
  cloud: 'Nuvem', containers: 'Contêineres', iac: 'Infraestrutura como código', cicd: 'CI/CD',
};

const asList = (value) => (Array.isArray(value) ? value : []);

// logo do X (o lucide não tem o ícone novo)
function XIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.72H5.58L16.67 19.2Z" />
    </svg>
  );
}

function InfoCard({ title, children, wide = false }) {
  return (
    <section className={`${styles.card} ${wide ? styles.cardWide : ''}`}>
      <h3 className={styles.cardTitle}>{title}</h3>
      {children}
    </section>
  );
}

function BulletList({ items }) {
  return (
    <ul className={styles.list}>
      {asList(items).map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function TagList({ items }) {
  return (
    <ul className={styles.tags}>
      {asList(items).map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function buildTabs(profile, isShared) {
  const { education = {}, market = {}, resources = {}, nextSteps = {} } = profile;
  const reading = resources.blogs
    ? ['Blogs e fóruns', resources.blogs]
    : resources.platforms
      ? ['Plataformas', resources.platforms]
      : ['Newsletters', resources.newsletters];

  return [
    {
      id: 'dia-a-dia',
      label: 'Dia a dia',
      icon: Briefcase,
      content: (
        <>
          {/* o texto de boas-vindas fala com quem fez o teste ("Sua análise…") */}
          {!isShared && <p className={styles.intro}>{profile.welcome.description}</p>}
          <div className={styles.grid}>
            <InfoCard title="O que você vai fazer">
              <BulletList items={profile.dailyTasks} />
            </InfoCard>
            <InfoCard title="Por que essa área vale a pena">
              <BulletList items={profile.whyAmazing} />
            </InfoCard>
          </div>
          {profile.quote && <blockquote className={styles.quote}>{profile.quote}</blockquote>}
        </>
      ),
    },
    {
      id: 'habilidades',
      label: 'Habilidades',
      icon: Wrench,
      content: (
        <div className={styles.grid}>
          <InfoCard title="Habilidades técnicas">
            <dl className={styles.skills}>
              {Object.entries(profile.technicalSkills || {}).map(([category, skills]) => (
                <div key={category}>
                  <dt>{SKILL_LABELS[category] || category}</dt>
                  <dd><TagList items={Array.isArray(skills) ? skills : [skills]} /></dd>
                </div>
              ))}
            </dl>
          </InfoCard>
          <InfoCard title="Habilidades comportamentais">
            <ul className={styles.checkList}>
              {asList(profile.behavioralSkills).map((skill) => (
                <li key={skill}>
                  <span className={styles.checkIcon} aria-hidden="true"><Check size={14} /></span>
                  {skill}
                </li>
              ))}
            </ul>
          </InfoCard>
        </div>
      ),
    },
    {
      id: 'formacao',
      label: 'Formação',
      icon: GraduationCap,
      content: (
        <div className={styles.grid}>
          <InfoCard title="Graduações"><BulletList items={education.graduations} /></InfoCard>
          <InfoCard title="Certificações"><BulletList items={education.certifications} /></InfoCard>
          {education.courses && <InfoCard title="Cursos técnicos e livres"><BulletList items={education.courses} /></InfoCard>}
          {education.bootcamps && <InfoCard title="Bootcamps"><BulletList items={education.bootcamps} /></InfoCard>}
          {education.postgraduate && <InfoCard title="Pós-graduação"><BulletList items={education.postgraduate} /></InfoCard>}
          <InfoCard title="Depois do básico"><BulletList items={nextSteps.advanced} /></InfoCard>
          {nextSteps.specializations && (
            <InfoCard title="Especializações possíveis" wide>
              <TagList items={nextSteps.specializations} />
            </InfoCard>
          )}
        </div>
      ),
    },
    {
      id: 'mercado',
      label: 'Mercado',
      icon: TrendingUp,
      content: (
        <div className={styles.grid}>
          <InfoCard title="Quem contrata" wide><TagList items={market.whoHires} /></InfoCard>
          <InfoCard title="Cargos de entrada"><BulletList items={market.entryCareers} /></InfoCard>
          <InfoCard title="Como se preparar para a primeira vaga">
            <ol className={styles.steps}>
              {asList(market.preparation).map((item) => <li key={item}>{item}</li>)}
            </ol>
          </InfoCard>
          {nextSteps.transition && (
            <InfoCard title="Vindo de outra área" wide><BulletList items={nextSteps.transition} /></InfoCard>
          )}
        </div>
      ),
    },
    {
      id: 'recursos',
      label: 'Recursos',
      icon: BookOpen,
      content: (
        <div className={styles.grid}>
          <InfoCard title="Livros"><BulletList items={resources.books} /></InfoCard>
          <InfoCard title="Canais do YouTube"><BulletList items={resources.youtube} /></InfoCard>
          <InfoCard title={reading[0]}><BulletList items={reading[1]} /></InfoCard>
          <InfoCard title="Ferramentas"><BulletList items={resources.tools} /></InfoCard>
          <InfoCard title="Comunidades"><BulletList items={nextSteps.communities} /></InfoCard>
          {nextSteps.projects && <InfoCard title="Projetos para praticar"><BulletList items={nextSteps.projects} /></InfoCard>}
        </div>
      ),
    },
  ];
}

export default function PerfilPage() {
  const { id } = useParams();
  const profile = profiles[id];
  const [copied, setCopied] = useState(false);
  const [previewId, setPreviewId] = useState(null);
  const [searchParams] = useSearchParams();
  // aberto a partir de um link compartilhado por outra pessoa
  const isShared = searchParams.get('compartilhado') === '1';

  useDocumentTitle(profile ? profile.title.replace(/^O /, '') : 'Perfil não encontrado');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!profile) {
    return (
      <div className={styles.page}>
        <TopBar />
        <Container as="main" className={styles.notFound}>
          <h1>Perfil não encontrado</h1>
          <p>O perfil que você está procurando não existe.</p>
          <Link to="/" className={`${styles.btn} ${styles.btnSecondary}`}>Voltar ao início</Link>
        </Container>
      </div>
    );
  }

  const ProfileIcon = profile.icon;
  const others = Object.entries(profiles).filter(([otherId]) => otherId !== id);

  // o link compartilhado sempre abre no modo "Resultado compartilhado"
  const shareUrl = `${window.location.origin}/perfil/${id}?compartilhado=1`;
  const shareText = `Meu perfil no teste vocacional NEXA é ${profile.title} (${profile.subtitle}). Descubra o seu:`;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  const xUrl = `https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copie o link:', shareUrl);
    }
  };

  return (
    <div className={styles.page} style={{ '--profile-color': profile.color, '--tab-indicator': profile.color }}>
      <Backdrop glows={[{ color: profile.color }]} />
      <TopBar />

      <Container as="main" className={styles.content}>
        {/* TOPO: resultado + trilha em PDF, sem precisar rolar */}
        <section className={styles.hero} aria-labelledby="profile-title">
          <div className={styles.summary}>
            <p className={styles.eyebrow}>
              {isShared ? <Share2 size={16} aria-hidden="true" /> : <Sparkles size={16} aria-hidden="true" />}
              {isShared ? 'Resultado compartilhado' : 'Seu resultado'}
            </p>
            <div className={styles.titleRow}>
              <span className={styles.profileIcon} aria-hidden="true">
                <ProfileIcon size={32} />
              </span>
              <div>
                <h1 id="profile-title" className={styles.title}>{profile.title}</h1>
                <p className={styles.subtitle}>{profile.subtitle}</p>
              </div>
            </div>
            <p className={styles.superpower}>
              <strong>{isShared ? 'Superpoder:' : 'Seu superpoder:'}</strong> {profile.welcome.superpower}
            </p>
          </div>

          {isShared ? (
            <aside className={styles.trailCard} aria-label="Faça o seu teste">
              <h2 className={styles.trailTitle}>E o seu perfil, qual é?</h2>
              <p className={styles.trailText}>
                Alguém compartilhou este resultado com você. Responda 10 perguntas e descubra
                qual dos 6 perfis tech combina com você.
              </p>
              <Link to="/questionario" className={`${styles.btn} ${styles.btnPrimary}`}>
                <ClipboardList size={20} aria-hidden="true" />
                Fazer o meu teste
              </Link>
              <a href={profile.pdf} download={`trilha-${id}.pdf`} className={styles.retake}>
                <Download size={16} aria-hidden="true" />
                Baixar a trilha deste perfil (PDF)
              </a>
            </aside>
          ) : (
            <aside className={styles.trailCard} aria-label="Trilha de estudos">
              <h2 className={styles.trailTitle}>Sua trilha de 4 semanas</h2>
              <p className={styles.trailText}>
                Um plano de estudos para os seus primeiros 30 dias como {profile.subtitle}.
              </p>
              <a href={profile.pdf} download={`trilha-${id}.pdf`} className={`${styles.btn} ${styles.btnPrimary}`}>
                <Download size={20} aria-hidden="true" />
                Baixar Trilha (PDF)
              </a>
              <Link to="/questionario" className={styles.retake}>
                <RotateCcw size={16} aria-hidden="true" />
                Refazer o teste
              </Link>
            </aside>
          )}
        </section>

        {/* CORPO: a pessoa escolhe o que ler */}
        <Tabs label={`Detalhes do perfil ${profile.title}`} tabs={buildTabs(profile, isShared)} />

        {/* COMPARTILHAR (só para quem fez o teste) */}
        {!isShared && (
          <section className={styles.share} aria-labelledby="share-title">
            <h2 id="share-title" className={styles.sectionTitle}>Compartilhe seu resultado</h2>
            <div className={styles.shareButtons}>
              <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnSecondary}`}>
                <Linkedin size={18} aria-hidden="true" />
                Compartilhar no LinkedIn
              </a>
              <a href={xUrl} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnSecondary}`}>
                <XIcon />
                Compartilhar no X
              </a>
              <button type="button" onClick={copyLink} className={`${styles.btn} ${styles.btnSecondary}`}>
                {copied ? <Check size={18} aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}
                {copied ? 'Link copiado' : 'Copiar link'}
              </button>
            </div>
            <p className={styles.srOnly} aria-live="polite">{copied ? 'Link copiado para a área de transferência' : ''}</p>
          </section>
        )}

        {/* OUTROS PERFIS */}
        <section className={styles.others} aria-labelledby="others-title">
          <h2 id="others-title" className={styles.sectionTitle}>Ver outros perfis</h2>
          <ul className={styles.othersGrid}>
            {others.map(([otherId, other]) => {
              const Icon = other.icon;
              return (
                <li key={otherId} className={styles.otherCard} style={{ '--other-color': other.color }}>
                  <span className={styles.otherIcon} aria-hidden="true"><Icon size={20} /></span>
                  <div className={styles.otherText}>
                    <h3>
                      <button type="button" className={styles.otherButton} onClick={() => setPreviewId(otherId)} aria-haspopup="dialog">
                        {other.title.replace(/^O /, '')}
                      </button>
                    </h3>
                    <p>{other.subtitle}</p>
                  </div>
                  <ArrowRight size={18} className={styles.otherArrow} aria-hidden="true" />
                </li>
              );
            })}
          </ul>
        </section>
      </Container>

      <ProfilePreview
        profile={previewId ? profiles[previewId] : null}
        onClose={() => setPreviewId(null)}
      />
    </div>
  );
}
