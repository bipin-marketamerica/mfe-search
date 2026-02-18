import { useEffect, useState } from "react";
import { useAtomValue } from "jotai";
import { searchAppConfig } from "../../utils/types/types";
import { appConfigAtom } from "mfeStore/store";
import {
  fetchCopilot,
  postCopilotFeedback,
} from "../service/unfranchise-copilot";

export const useSearchCopilot = (query: string) => {
  const appConfigValue = useAtomValue<searchAppConfig>(appConfigAtom);
  const [copilotVal, setCopilotVal] = useState<{
    answer: string;
    id: number;
  }>({ answer: "", id: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<boolean>(false);
  const [feedbackError, setFeedbackError] = useState<boolean>(false);
  const [feedbackSubmiting, setFeedbackSubmitting] = useState<boolean>(false);

  const getSearchCopilot = async () => {
    try {
      const res = await fetchCopilot(appConfigValue, query);
      console.log("res in hook", res);
      setCopilotVal({
        answer: res?.response?.answer || "",
        id: res.response.log_id,
      });
    } catch (err) {
      console.log("error in hook", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const submitCopilotResponse = async (
    id: string,
    comments: string,
    review: string
  ) => {
    setFeedbackSubmitting(true);
    try {
      await postCopilotFeedback(comments, review, id);
    } catch (err) {
      setFeedbackError(true);
    } finally {
      setFeedbackSubmitting(false);
    }
  };

  return {
    getSearchCopilot,
    submitCopilotResponse,
    copilotVal,
    loading,
    error,
    feedbackError,
    feedbackSubmiting,
  };
};
