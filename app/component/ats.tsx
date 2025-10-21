import React from 'react';

interface Suggestion {
  type: 'good' | 'improve';
  tip: string;
}

interface ATSProps {
  score: number;
  suggestions: Suggestion[];
}

const ATS: React.FC<ATSProps> = ({ score, suggestions }) => {
  const subtitle = score > 69 ? 'Great Job!' : score > 49 ? 'Good Start' : 'Needs Improvement';
  const iconSrc =
    score > 69
      ? '/icons/ats-good.svg'
      : score > 49
      ? '/icons/ats-warning.svg'
      : '/icons/ats-bad.svg';

  return (
    <div className="bg-white rounded-2xl shadow-md w-full p-6 space-y-6">
      {/* Top section with icon */}
      <div className="flex items-center gap-4 mb-4">
        <img src={iconSrc} alt="ATS Icon" className="w-12 h-12" />
        <div>
          <h2 className="text-2xl font-bold">ATS Score - {isNaN(score) ? 0 : score}/100</h2>
          <h3 className="text-xl font-semibold mt-1">{subtitle}</h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600">
        This score represents how well your resume is likely to perform in Applicant Tracking Systems used by employers.
      </p>

      {/* Dynamic suggestions */}
      <div className="space-y-2">
        {suggestions.map((suggestion, idx) => (
          <p
            key={idx}
            className={suggestion.type === 'good' ? 'text-green-700' : 'text-amber-700'}
          >
            {suggestion.type === 'good' ? '✓' : '△'} {suggestion.tip}
          </p>
        ))}
      </div>

      {/* Closing encouragement */}
      <p className="text-gray-700 italic mt-4">
        Keep refining your resume to improve your chances of getting past ATS filters and into the hands of recruiters.
      </p>
    </div>
  );
};

export default ATS;
