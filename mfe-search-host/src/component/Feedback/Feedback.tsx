import React from "react";
import "./Feedback.scss";
import FeedbackForm from "../FeedbackForm/FeedbackForm";
import { useContentStrings } from "../../api/hooks/useContentStrings";

const Feedback: React.FC = () => {
  const [isFormDisplayed, setFromDisplayed] = React.useState<boolean>(false);
  const { getString } = useContentStrings();
  return (
    <>
      <div className="feedback-container">
        <h2>{getString("wantToProvideFeedback")}</h2>
        <p>{getString("constantlyLookingToImprove")}</p>
        <button
          className="feedback-button"
          onClick={() => setFromDisplayed(true)}
        >
          {getString("giveFeedback")}
        </button>
      </div>
      {isFormDisplayed && <FeedbackForm />}
    </>
  );
};

export default Feedback;
