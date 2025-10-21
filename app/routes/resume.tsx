import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { usePuterStore } from "~/lib/puter";
import Summary from "../component/summary";
import ATS from "../component/ats";
import Details from "../component/details";

export const meta = () => [
  { title: "Resumind | Review" },
  { name: "description", content: "Detailed review of your resume" },
];

// Feedback interface (adjust according to your AI structure)
interface Feedback {
  overall_rating?: number; // 0-10 scale
  ats_compatibility?: number; // 0-10 scale
  content_quality?: number; // 0-10 scale
  format_and_design?: number; // 0-10 scale
  ats_optimization_tips?: string[]; // array of strings from AI
  detailed_feedback?: {
    section_feedback?: {
      toneAndStyle?: { score: number };
      content?: { score: number };
      structure?: { score: number };
      skills?: { score: number };
      formatting?: { score: number };
    };
  };
}

const Resume = () => {
  const { auth, isLoading, fs, kv } = usePuterStore();
  const { id } = useParams();
  const [imageUrl, setImageUrl] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const navigate = useNavigate();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !auth.isAuthenticated) navigate(`/auth?next=/resume/${id}`);
  }, [isLoading, auth.isAuthenticated, navigate, id]);

  // Load resume and feedback
  useEffect(() => {
    const loadResume = async () => {
      const resumeData = await kv.get(`resume:${id}`);
      if (!resumeData) return;

      const data = typeof resumeData === "string" ? JSON.parse(resumeData) : resumeData;

      const resumeBlob = await fs.read(data.resumePath);
      if (resumeBlob) setResumeUrl(URL.createObjectURL(new Blob([resumeBlob], { type: 'application/pdf' })));

      const imageBlob = await fs.read(data.imagePath);
      if (imageBlob) setImageUrl(URL.createObjectURL(imageBlob));

      setFeedback(data.feedback);
    };

    loadResume();
  }, [id, kv, fs]);

  return (
    <main className="!pt-0">
      <nav className="resume-nav">
        <Link to="/" className="back-button">
          <img src="/icons/back.svg" alt="back" className="w-2.5 h-2.5" />
          <span className="text-gray-800 text-sm font-semibold">Back to Homepage</span>
        </Link>
      </nav>

      <div className="flex flex-row w-full max-lg:flex-col-reverse">
        <section className="feedback-section bg-[url('images/bg-small.svg')] bg-cover h-[100vh] sticky top-0 flex items-center justify-around">
          {imageUrl && resumeUrl && (
            <div className="animate-in fade-in duration-1000 gradient-border max-sm:m-0 h-[90%] max-xl:h-fit w-fit">
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src={imageUrl}
                  alt="resume preview"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </a>
            </div>
          )}
        </section>

        <section className="feedback-section">
          <h2 className="text-4xl !text-black font-bold">Resume Review</h2>

          {feedback ? (
            <div className="flex flex-col gap-8 animate-in duration-1000">
              {/* Summary Section */}
              <Summary feedback={feedback} />

              {/* ATS Section */}
              <ATS
              score={Math.round((feedback.ats_compatibility ?? 0) * 10)} // scale 0-100
              suggestions={[
             { type: 'good', tip: 'Clean formatting with clear section headers' },
               { type: 'good', tip: 'Consistent bullet point structure' },
               { type: 'improve', tip: 'Add more relevant keywords from job description' },
             { type: 'improve', tip: 'Include a professional summary section' },
              ]}
              />

              {/* Details Section */}
              <Details feedback={feedback} />
            </div>
          ) : (
            <img src="/images/resume-scan-2.gif" className="w-full" alt="Loading resume..." />
          )}
        </section>
      </div>
    </main>
  );
};

export default Resume;
