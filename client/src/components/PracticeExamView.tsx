import { useState } from 'react';
import { generatePracticeExam, gradePracticeExam } from '../lib/publicApi';
import type { GradedExamSummary, PublicExamQuestion } from '../types/api';
import type { AwsDomain, ExamOption, PublicSection } from '../types/aws';
import { ExamResultView } from './exam/ExamResultView';
import { ExamRunnerView } from './exam/ExamRunnerView';
import { ExamSetupView } from './exam/ExamSetupView';

interface PracticeExamViewProps {
  onSelectSection: (section: PublicSection) => void;
}

// Orchestrates setup, active exam runner, and graded results for practice exams.
export function PracticeExamView({ onSelectSection }: PracticeExamViewProps) {
  const [selectedDomains, setSelectedDomains] = useState<AwsDomain[]>([
    'CloudConcepts',
    'Security',
    'Technology',
    'Billing',
  ]);
  const [count, setCount] = useState<number>(20);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [questions, setQuestions] = useState<PublicExamQuestion[] | null>(null);
  const [summary, setSummary] = useState<GradedExamSummary | null>(null);

  const toggleDomain = (domain: AwsDomain) => {
    setSelectedDomains((prev) =>
      prev.includes(domain) ? prev.filter((item) => item !== domain) : [...prev, domain]
    );
  };

  const handleGenerate = async () => {
    if (selectedDomains.length === 0) {
      setError('Select at least one domain first.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const response = await generatePracticeExam(selectedDomains, count);
      if (response.questions.length === 0) {
        setError('No published questions exist for the selected domains yet. Import questions in Admin first.');
        return;
      }
      setSummary(null);
      setQuestions(response.questions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate practice exam.');
    } finally {
      setLoading(false);
    }
  };

  const handleGrade = async (answers: { questionId: number; selectedOption: ExamOption | null }[]) => {
    setLoading(true);
    setError('');
    try {
      const result = await gradePracticeExam(answers);
      setSummary(result);
      setQuestions(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to grade exam.');
    } finally {
      setLoading(false);
    }
  };

  if (summary) {
    return <ExamResultView summary={summary} onRestart={() => setSummary(null)} />;
  }

  if (questions) {
    return (
      <ExamRunnerView
        questions={questions}
        submitting={loading}
        onSubmit={handleGrade}
        onCancel={() => setQuestions(null)}
      />
    );
  }

  return (
    <ExamSetupView
      selectedDomains={selectedDomains}
      count={count}
      loading={loading}
      error={error}
      onToggleDomain={toggleDomain}
      onSelectCount={setCount}
      onGenerate={() => void handleGenerate()}
      onSelectSection={onSelectSection}
    />
  );
}
