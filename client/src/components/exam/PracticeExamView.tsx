import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { generatePracticeExam, gradePracticeExam } from '../../lib/publicApi';
import type { GradedExamSummary, PublicExamQuestion } from '../../types/api';
import type { AwsDomain, ExamOption, PublicSection } from '../../types/aws';
import { ExamRunnerSkeleton } from '../common/SkeletonLoaders';
import { ExamResultView } from './ExamResultView';
import { ExamRunnerView } from './ExamRunnerView';
import { ExamSetupView } from './ExamSetupView';

interface PracticeExamViewProps {
  onSelectSection: (section: PublicSection) => void;
}

// Orchestrates practice exam setup, skeleton loading, active runner, and graded results.
export function PracticeExamView({ onSelectSection }: PracticeExamViewProps) {
  const [selectedDomains, setSelectedDomains] = useState<AwsDomain[]>([
    'CloudConcepts',
    'Security',
    'Technology',
    'Billing',
  ]);
  const [count, setCount] = useState<number>(20);
  const [error, setError] = useState('');
  const [questions, setQuestions] = useState<PublicExamQuestion[] | null>(null);
  const [summary, setSummary] = useState<GradedExamSummary | null>(null);

  const generateMutation = useMutation({
    mutationFn: () => generatePracticeExam(selectedDomains, count),
    onSuccess: (response) => {
      if (response.questions.length === 0) {
        setError('No published questions exist for the selected domains yet. Import questions in Admin first.');
        return;
      }
      setError('');
      setSummary(null);
      setQuestions(response.questions);
    },
    onError: (err) => setError(err instanceof Error ? err.message : 'Unable to generate practice exam.'),
  });

  const gradeMutation = useMutation({
    mutationFn: (answers: { questionId: number; selectedOption: ExamOption | null }[]) =>
      gradePracticeExam(answers),
    onSuccess: (result) => {
      setError('');
      setSummary(result);
      setQuestions(null);
    },
    onError: (err) => setError(err instanceof Error ? err.message : 'Unable to grade exam.'),
  });

  const toggleDomain = (domain: AwsDomain) => {
    setSelectedDomains((prev) =>
      prev.includes(domain) ? prev.filter((item) => item !== domain) : [...prev, domain]
    );
  };

  const handleGenerate = () => {
    if (selectedDomains.length === 0) {
      setError('Select at least one domain first.');
      return;
    }
    setError('');
    generateMutation.mutate();
  };

  if (generateMutation.isPending) {
    return <ExamRunnerSkeleton />;
  }

  if (summary) {
    return <ExamResultView summary={summary} onRestart={() => setSummary(null)} />;
  }

  if (questions) {
    return (
      <ExamRunnerView
        questions={questions}
        submitting={gradeMutation.isPending}
        onSubmit={(answers) => gradeMutation.mutate(answers)}
        onCancel={() => setQuestions(null)}
      />
    );
  }

  return (
    <ExamSetupView
      selectedDomains={selectedDomains}
      count={count}
      loading={generateMutation.isPending}
      error={error}
      onToggleDomain={toggleDomain}
      onSelectCount={setCount}
      onGenerate={handleGenerate}
      onSelectSection={onSelectSection}
    />
  );
}
