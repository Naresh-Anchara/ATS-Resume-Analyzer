import { Link } from "react-router";
import ScoreCircle from "./scoreCircle";
import { usePuterStore } from "~/lib/puter";
import { useEffect, useState } from "react";

const ResumeCart = ({ resume }: { resume: Resume }) => {
  const { fs } = usePuterStore();
  const [resumeUrl, setResumeUrl] = useState("");

  useEffect(() => {
    const loadResume = async () => {
      const blob = await fs.read(resume.imagePath);
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      setResumeUrl(url);
    };
    loadResume();
  }, [resume.imagePath, fs]);

  // ✅ Safely calculate overall score and scale it out of 100
  const feedback = resume.feedback || {};
  let overallScore =
    feedback.overall_rating ??
    (() => {
      const sectionScores =
        feedback?.detailed_feedback?.section_feedback ?? {};
      const scores = Object.values(sectionScores)
        .map((s: any) => s?.score)
        .filter((v: any) => typeof v === "number");
      if (scores.length === 0) return 0;
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      return Math.round(avg);
    })();

  // Multiply by 10 to make it out of 100
  overallScore = Math.min(Math.round(overallScore * 10), 100);

  return (
    <Link
      to={`/resume/${resume.id}`}
      className="resume-card animate-in fade-in duration-1000"
    >
      <div className="resume-cart-header flex items-center justify-between">
        <div className="flex flex-col gap-2">
          {resume.companyName && (
            <h2 className="!text-black font-bold break-words">
              {resume.companyName}
            </h2>
          )}
          {resume.jobTitle && (
            <h3 className="text-lg break-words text-grey-500">
              {resume.jobTitle}
            </h3>
          )}
          {!resume.companyName && !resume.jobTitle && (
            <h2 className="!text-black font-bold">Resume</h2>
          )}
        </div>
        <div className="flex-shrink-0">
          <ScoreCircle score={overallScore} />
        </div>
      </div>

      {resumeUrl && (
        <div className="gradient-border animate-in fade-in duration-1000">
          <div className="w-full h-full">
            <img
              src={resumeUrl}
              alt="resume"
              className="w-full h-[350px] max-sm:h-[200px] object-cover object-top"
            />
          </div>
        </div>
      )}
    </Link>
  );
};

export default ResumeCart;
