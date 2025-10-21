import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionContent,
} from "./accordion";
import { cn } from "~/lib/utlis";

interface Feedback {
  overall_rating?: number;
  ats_compatibility?: number;
  content_quality?: number;
  format_and_design?: number;
  relevance_to_job?: number;
  section_ratings?: Record<string, number>;
  detailed_feedback?: {
    strengths?: string[] | any; // handle non-array
    weaknesses?: string[] | any;
    improvement_suggestions?: string[] | any;
    ats_optimization_tips?: string[] | any;
  };
  final_recommendations?: string[];
  keyword_analysis?: {
    present_relevant_keywords?: string[];
    missing_relevant_keywords?: string[];
  };
}

interface DetailsProps {
  feedback: Feedback;
}

const Details: React.FC<DetailsProps> = ({ feedback }) => {
  if (!feedback) return <p>No feedback available.</p>;

  // Safe render list: normalize to array
  const renderList = (items?: any, color?: string) => {
    let listItems: string[] = [];

    // Normalize objects or arrays
    if (Array.isArray(items)) {
      listItems = items;
    } else if (items && typeof items === "object") {
      // If object with numeric keys (from AI sometimes)
      listItems = Object.values(items).flatMap((val) =>
        Array.isArray(val) ? val : [String(val)]
      );
    }

    if (listItems.length === 0) {
      return <p className="text-gray-500">No data available.</p>;
    }

    return (
      <ul className={cn("list-disc ml-6 space-y-1", color)}>
        {listItems.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md space-y-4">
      <h2 className="text-2xl font-bold mb-2">Detailed Resume Feedback</h2>
      <p className="text-gray-500 mb-4">
        Click each section below to view AI-generated analysis and suggestions.
      </p>

      <Accordion type="single" collapsible className="space-y-2">
        <AccordionItem id="section-ratings">
          <AccordionHeader itemId="section-ratings">
            <h3 className="font-semibold text-lg">Section Ratings</h3>
          </AccordionHeader>
          <AccordionContent itemId="section-ratings">
            <ul className="list-disc ml-6 space-y-1">
              {Object.entries(feedback.section_ratings || {}).map(
                ([section, score]) => (
                  <li key={section} className="capitalize">
                    {section}: {score}/10
                  </li>
                )
              )}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="strengths">
          <AccordionHeader itemId="strengths">
            <h3 className="font-semibold text-lg text-green-700">Strengths</h3>
          </AccordionHeader>
          <AccordionContent itemId="strengths">
            {renderList(feedback.detailed_feedback?.strengths, "text-green-700")}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="weaknesses">
          <AccordionHeader itemId="weaknesses">
            <h3 className="font-semibold text-lg text-red-700">Weaknesses</h3>
          </AccordionHeader>
          <AccordionContent itemId="weaknesses">
            {renderList(feedback.detailed_feedback?.weaknesses, "text-red-700")}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="improvements">
          <AccordionHeader itemId="improvements">
            <h3 className="font-semibold text-lg text-yellow-700">
              Improvement Suggestions
            </h3>
          </AccordionHeader>
          <AccordionContent itemId="improvements">
            {renderList(
              feedback.detailed_feedback?.improvement_suggestions,
              "text-yellow-700"
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="ats-tips">
          <AccordionHeader itemId="ats-tips">
            <h3 className="font-semibold text-lg text-blue-700">
              ATS Optimization Tips
            </h3>
          </AccordionHeader>
          <AccordionContent itemId="ats-tips">
            {renderList(
              feedback.detailed_feedback?.ats_optimization_tips,
              "text-blue-700"
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="recommendations">
          <AccordionHeader itemId="recommendations">
            <h3 className="font-semibold text-lg text-purple-700">
              Final Recommendations
            </h3>
          </AccordionHeader>
          <AccordionContent itemId="recommendations">
            {renderList(feedback.final_recommendations, "text-purple-700")}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="keywords">
          <AccordionHeader itemId="keywords">
            <h3 className="font-semibold text-lg text-gray-700">
              Keyword Analysis
            </h3>
          </AccordionHeader>
          <AccordionContent itemId="keywords">
            <p>
              <strong>Present:</strong>{" "}
              {feedback.keyword_analysis?.present_relevant_keywords?.join(", ") ||
                "N/A"}
            </p>
            <p>
              <strong>Missing:</strong>{" "}
              {feedback.keyword_analysis?.missing_relevant_keywords?.join(", ") ||
                "N/A"}
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default Details;
