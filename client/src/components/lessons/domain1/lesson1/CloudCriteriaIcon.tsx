import type { CloudCriterionIconId } from '../../../../data/domain1/cloudCriteria';

interface CloudCriteriaIconProps {
  id: CloudCriterionIconId;
  color: string;
}

// Crisp 24px vector icons for the five Cloud Criteria tiles.
export function CloudCriteriaIcon({ id, color }: CloudCriteriaIconProps) {
  const shared = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-6 w-6',
    'aria-hidden': true,
  };

  if (id === 'self-service') {
    return (
      <svg {...shared}>
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
      </svg>
    );
  }
  if (id === 'network') {
    return (
      <svg {...shared}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
      </svg>
    );
  }
  if (id === 'pooling') {
    return (
      <svg {...shared}>
        <rect x="3" y="4" width="18" height="5" rx="1.5" />
        <rect x="3" y="10.5" width="18" height="5" rx="1.5" />
        <rect x="3" y="17" width="18" height="4" rx="1.5" />
      </svg>
    );
  }
  if (id === 'elasticity') {
    return (
      <svg {...shared}>
        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
      </svg>
    );
  }
  return (
    <svg {...shared}>
      <path d="M4 17a8 8 0 1 1 16 0" />
      <path d="M12 13l4-4" />
      <circle cx="12" cy="14" r="1.5" fill={color} />
    </svg>
  );
}
