import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { calcularPerfil } from '../utils/calcularPerfil';
import { questions } from '../data/questions';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Container from '../components/Container/Container';
import NexaLogo from '../components/NexaLogo/NexaLogo';
import Backdrop from '../components/Backdrop/Backdrop';
import styles from './QuestionarioPage.module.css';

export default function QuestionarioPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedOption, setSelectedOption] = useState(null);
  const navigate = useNavigate();

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleSelectOption = (option) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (selectedOption) {
      const newAnswers = { ...answers, [currentQuestion]: selectedOption };
      setAnswers(newAnswers);
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(newAnswers[currentQuestion + 1] || null);
      } else {
        const result = calcularPerfil(Object.values(newAnswers));
        navigate(`/perfil/${result.profileId}`);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[currentQuestion - 1] || null);
    }
  };

  const question = questions[currentQuestion];

  return (
    <div className={styles.quizPage}>
      <Backdrop />

      <header className={styles.quizHeader}>
        <Container className={styles.quizHeaderInner}>
          <Link to="/" className={styles.backButton}>
            <ArrowLeft size={18} aria-hidden="true" />
            Voltar
          </Link>
          <Link to="/" aria-label="NEXA, página inicial">
            <NexaLogo size="sm" />
          </Link>
        </Container>
      </header>

      <Container className={styles.quizContainer}>
        <div className={styles.progressSection}>
          <div className={styles.progressInfo}>
            <span>Pergunta {currentQuestion + 1} de {questions.length}</span>
            <span className={styles.progressPercentage}>{Math.round(progress)}%</span>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className={styles.questionCard}>
          <h2 className={styles.questionText}>{question.text}</h2>

          <div className={styles.optionsGrid}>
            {Object.entries(question.options).map(([key, value]) => (
              <button
                key={key}
                className={`${styles.optionButton} ${selectedOption === key ? styles.selected : ''}`}
                onClick={() => handleSelectOption(key)}
              >
                <span className={styles.optionLetter}>{key}</span>
                <span className={styles.optionText}>{value}</span>
                <span className={styles.optionCheck} aria-hidden="true"><Check size={14} /></span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.navigationButtons}>
          <button
            className={`${styles.btnNav} ${styles.btnPrevious}`}
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Anterior
          </button>
          
          <button
            className={`${styles.btnNav} ${styles.btnNext}`}
            onClick={handleNext}
            disabled={!selectedOption}
          >
            {currentQuestion === questions.length - 1 ? 'Ver Resultado' : 'Próxima'}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </div>
  );
}
