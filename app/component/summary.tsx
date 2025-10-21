import ScoreGauge from "~/component/scoreGauge";
import ScoreBadge from "~/component/scoreBadge";

interface Feedback {
  overall_rating?: number;
  ats_compatibility?: number;
  content_quality?: number;
  format_and_design?: number;
  detailed_feedback?: {
    section_feedback?: {
      toneAndStyle?: { score: number };
      content?: { score: number };
      structure?: { score: number };
      skills?: { score: number };
    };
  };
}

const Category = ({ title, score }: { title: string; score: number }) => {
  const textColor =
    score > 70 ? "text-green-600" : score > 49 ? "text-yellow-600" : "text-red-600";

  return (
    <div className="resume-summary">
      <div className="category">
        <div className="flex flex-row gap-2 items-center justify-center">
          <p className="text-2xl">{title}</p>
          <ScoreBadge score={score} />
        </div>
        <p className="text-2xl">
          <span className={textColor}>{score}</span>/100
        </p>
      </div>
    </div>
  );
};

const Summary = ({ feedback }: { feedback: Feedback }) => {
  const getScore = (value?: number) => {
    if (typeof value === "number" && !isNaN(value)) return Math.round(value * 10);
    return 0;
  };

  const overallScore = getScore(feedback.overall_rating);

  const toneScore = getScore(
    feedback.detailed_feedback?.section_feedback?.toneAndStyle?.score ??
      feedback.ats_compatibility
  );
  const contentScore = getScore(
    feedback.detailed_feedback?.section_feedback?.content?.score ??
      feedback.content_quality
  );
  const structureScore = getScore(
    feedback.detailed_feedback?.section_feedback?.structure?.score ??
      feedback.format_and_design
  );
  const skillsScore = getScore(
    feedback.detailed_feedback?.section_feedback?.skills?.score ??
      feedback.content_quality ??
      feedback.ats_compatibility
  );

  return (
    <div className="bg-white rounded-2xl shadow-md w-full">
      <div className="flex flex-row items-center p-4 gap-8">
        <ScoreGauge score={overallScore} />
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold">Your Resume Score</h2>
          <p className="text-sm text-gray-500">
            This score is calculated based on the variables listed below.
          </p>
        </div>
      </div>

      <Category title="Tone & Style" score={toneScore} />
      <Category title="Content" score={contentScore} />
      <Category title="Structure" score={structureScore} />
      <Category title="Skills" score={skillsScore} />
    </div>
  );
};

export default Summary;
