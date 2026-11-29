import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { calcularPerfil } from '../utils/calcularPerfil';
import { questions } from '../data/questions';
import Container from '../components/Container/Container';
import NexaLogo from '../components/NexaLogo/NexaLogo';
import Backdrop from '../components/Backdrop/Backdrop';
import styles from './QuestionarioPage.module.css';

// tempo entre escolher uma opção e ir para a próxima pergunta
const AUTO_ADVANCE_MS = 300;

export default function QuestionarioPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [direction, setDirection] = useState('forward');
  const navigate = useNavigate();

  const timerRef = useRef(null);
  const titleRef = useRef(null);
  const isFirstRender = useRef(true);

  const question = questions[currentQuestion];
  const selectedOption = answers[currentQuestion] ?? null;
  const isLast = currentQuestion === questions.length - 1;
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const goTo = useCallback((index, dir) => {
    clearTimeout(timerRef.current);
    timerRef.current = null;
    setDirection(dir);
    setCurrentQuestion(index);
  }, []);

  const finish = useCallback((finalAnswers) => {
    const ordered = questions.map((_, i) => finalAnswers[i]);
    const result = calcularPerfil(ordered);
    navigate(`/perfil/${result.profileId}`);
  }, [navigate]);

  const handleNext = useCallback(() => {
    if (!selectedOption) return;
    if (isLast) {
      finish(answers);
    } else {
      goTo(currentQuestion + 1, 'forward');
    }
  }, [selectedOption, isLast, answers, currentQuestion, finish, goTo]);

  const handlePrevious = useCallback(() => {
    if (currentQuestion > 0) goTo(currentQuestion - 1, 'back');
  }, [currentQuestion, goTo]);

  const handleSelectOption = useCallback((option) => {
    // ignora cliques repetidos enquanto o avanço automático está pendente
    if (timerRef.current) return;

    setAnswers((prev) => ({ ...prev, [currentQuestion]: option }));

    // na última pergunta, não avança sozinho: a pessoa confirma em "Ver resultado"
    if (!isLast) {
      timerRef.current = setTimeout(() => goTo(currentQuestion + 1, 'forward'), AUTO_ADVANCE_MS);
    }
  }, [currentQuestion, isLast, goTo]);

  // Teclado: A–F escolhem a opção, Enter avança
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toUpperCase();
      if (key.length === 1 && key in question.options) {
        e.preventDefault();
        handleSelectOption(key);
        return;
      }

      // Enter num botão ou link já dispara o clique nativo; não duplicar
      if (e.key === 'Enter' && !e.target.closest('button, a')) {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [question, handleSelectOption, handleNext]);

  // ao trocar de pergunta, leva o foco ao enunciado (leitores de tela anunciam a nova pergunta)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    titleRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [currentQuestion]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <div className={styles.quizPage}>
      <Backdrop />

      <header className={styles.quizHeader}>
        <Container className={styles.quizHeaderInner}>
          <Link to="/" className={styles.backButton}>
            <ArrowLeft size={18} aria-hidden="true" />
            Sair do teste
          </Link>
          <Link to="/" aria-label="NEXA, página inicial">
            <NexaLogo size="sm" />
          </Link>
        </Container>
      </header>

      <Container as="main" className={styles.quizContainer}>
        <div className={styles.progressSection}>
          <div className={styles.progressInfo}>
            <span>Pergunta {currentQuestion + 1} de {questions.length}</span>
            <span className={styles.progressPercentage}>{Math.round(progress)}%</span>
          </div>
          <div
            className={styles.progressBar}
            role="progressbar"
            aria-label="Progresso do teste"
            aria-valuemin={1}
            aria-valuemax={questions.length}
            aria-valuenow={currentQuestion + 1}
          >
            <div className={styles.progressFill} style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div
          key={currentQuestion}
          className={`${styles.questionCard} ${direction === 'back' ? styles.enterBack : styles.enterForward}`}
        >
          <h1 ref={titleRef} tabIndex={-1} id="question-title" className={styles.questionText}>
            {question.text}
          </h1>

          <div className={styles.optionsGrid} role="group" aria-labelledby="question-title">
            {Object.entries(question.options).map(([key, value]) => {
              const isSelected = selectedOption === key;
              return (
                <button
                  key={key}
                  type="button"
                  className={`${styles.optionButton} ${isSelected ? styles.selected : ''}`}
                  onClick={() => handleSelectOption(key)}
                  aria-pressed={isSelected}
                  aria-keyshortcuts={key}
                >
                  <span className={styles.optionLetter} aria-hidden="true">{key}</span>
                  <span className={styles.optionText}>{value}</span>
                  <span className={styles.optionCheck} aria-hidden="true"><Check size={14} /></span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.navigationButtons}>
          <button
            type="button"
            className={`${styles.btnNav} ${styles.btnPrevious}`}
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Anterior
          </button>

          <button
            type="button"
            className={`${styles.btnNav} ${styles.btnNext} ${isLast && selectedOption ? styles.btnReady : ''}`}
            onClick={handleNext}
            disabled={!selectedOption}
          >
            {isLast ? 'Ver resultado' : 'Próxima'}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        <p className={styles.hint}>
          Use as teclas <kbd>A</kbd>–<kbd>F</kbd> para escolher e <kbd>Enter</kbd> para avançar.
        </p>
      </Container>
    </div>
  );
}
