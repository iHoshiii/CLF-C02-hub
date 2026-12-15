import type { ReviewerNote } from '../types/api';
import { DOMAIN_1_LESSONS } from './domain1/domain1Lessons';

// Combined client-side Study Track lessons across all CLF-C02 domains.
export const STUDY_TRACK_LESSONS: ReviewerNote[] = [...DOMAIN_1_LESSONS];
