import React, { useState } from "react";
import "./SearchCopilotFeedbackForm.scss";
import { useContentStrings } from "../../api/hooks/useContentStrings";
import { ThumbsUp, ThumbsDown } from "../Icons/Icons";
import { useSearchCopilot } from "../../api/hooks/useSearchCopilot";

interface SearchCopilotFeedbackFormProps {
  query: string;
  questionId: string;
}
const SearchCopilotFeedbackForm: React.FC<SearchCopilotFeedbackFormProps> = ({
  query,
  questionId,
}) => {
  const { getString } = useContentStrings();
  const [feedbackResponse, setFeedbackResponse] = useState<"1" | "2">();
  const [feedbackFormData, setFeedbackFormData] = useState<string>("");
  const [isFeedbackSubmitted, setIsFeedbackSubmitted] =
    useState<boolean>(false);
  const { submitCopilotResponse, feedbackError, feedbackSubmiting } =
    useSearchCopilot(query);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitCopilotResponse(
      questionId,
      feedbackFormData,
      feedbackResponse!
    );
    setIsFeedbackSubmitted(true);
  };
  return (
    <div className="response-description-feedback-container">
      {!isFeedbackSubmitted ? (
        <>
          <div className="response-description-feedback-icons">
            <div onClick={() => setFeedbackResponse("1")}>
              <ThumbsUp selected={feedbackResponse} />
            </div>
            <div onClick={() => setFeedbackResponse("2")}>
              <ThumbsDown selected={feedbackResponse} />
            </div>
          </div>
          {feedbackResponse && (
            <div className="response-description-feedback-form">
              <form onSubmit={handleSubmit}>
                <textarea
                  className={"feedback-form-textarea"}
                  value={feedbackFormData}
                  onChange={(e) => setFeedbackFormData(e.target.value)}
                  placeholder={getString("enterFeedbackHere-placeholder")}
                />
                <button className="feedback-submit-button" type="submit">
                  {feedbackSubmiting
                    ? "Submitting"
                    : getString("submitFeedback")}
                </button>
              </form>
            </div>
          )}
        </>
      ) : (
        <div className="feedback-submitted-container">
          {feedbackError ? (
            <p className="feedback-form-thanks">
              {getString("errorSubmittingFeedback")}
            </p>
          ) : (
            <>
              <p className="feedback-form-thanks">
                {getString("thanksForFeedback")}
              </p>
              <p className="feedback-form-review">
                {getString("ngSearchFeedback")}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
};
export default SearchCopilotFeedbackForm;
