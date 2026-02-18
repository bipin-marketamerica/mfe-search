import React, { useState, useMemo, useEffect, useRef } from "react";
import "./FeedbackForm.scss";
import Spinner from "../Spinner/Spinner";
import { postFeedback } from "../../api/service/feedback";
import { useAtomValue } from "jotai";
import { searchAppConfig } from "../../utils/types/types";
import { appConfigAtom } from "mfeStore/store";
import {
  GET_API_ENDPOINT_BASE_URL,
  GET_API_MODE,
} from "../../utils/urlResolvers";
import { useContentStrings } from "../../api/hooks/useContentStrings";

const FeedbackForm: React.FC = () => {
  const [isloading, setLoading] = useState(false);
  const appConfigValue = useAtomValue<searchAppConfig>(appConfigAtom);
  const [isFeebbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const feedbackFormRef = useRef<HTMLDivElement>(null);

  const { sessionId, siteId } = appConfigValue;

  const apiMode = useMemo(() => GET_API_MODE(), []);
  const apiBaseUrl = useMemo(() => {
    return GET_API_ENDPOINT_BASE_URL(apiMode);
  }, []);

  const { getString } = useContentStrings();

  useEffect(() => {
    if (feedbackFormRef.current) {
      feedbackFormRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, []);

  if (isloading) return <Spinner />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) {
      const errorString = getString("pleaseEnterComment") || "";
      setError(errorString);
    } else {
      setLoading(true);
      try {
        await postFeedback(
          apiBaseUrl,
          feedback,
          appConfigValue.pcId == "" ? null : appConfigValue.pcId,
          sessionId,
          siteId
        );
      } catch (err) {
        setLoading(false);
        setFeedbackSubmitted(true);
      } finally {
        setLoading(false);
        setFeedbackSubmitted(true);
      }
    }
  };

  return (
    <div className="feedback-form" ref={feedbackFormRef}>
      {!isFeebbackSubmitted ? (
        <>
          <p className="feedback-form__text">
            {getString("weConstantlyStriveAndGreatly")}
          </p>
          <p className="feedback-form__email-prompt">
            {getString("provideEmailForContact")}
          </p>
          <form onSubmit={handleSubmit}>
            <div className="feedback-form__input-group">
              <label className="feedback_label">{getString("feedback")}</label>
              <textarea
                id="feedback"
                className={"feedback-form__textarea"}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder={getString("enterFeedbackHere-placeholder")}
              />
              {error && <p className="feedback-form__error">{error}</p>}
            </div>
            <button className="feedback-form__submit-button" type="submit">
              {getString("submitFeedback")}
            </button>
          </form>
        </>
      ) : (
        <>
          <p className="feedback-form__thanks">
            {getString("thanksForFeedback")}
          </p>
          <p className="feedback-form__review">
            {getString("ngSearchFeedback")}
          </p>
        </>
      )}
    </div>
  );
};

export default FeedbackForm;
