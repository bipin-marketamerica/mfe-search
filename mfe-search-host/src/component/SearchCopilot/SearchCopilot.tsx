import React, { useEffect, useState } from "react";
import { useSearchCopilot } from "../../api/hooks/useSearchCopilot";
import PureSkeleton from "../Skeleton/PureSkeleton";
import DOMPurify from "dompurify";
import { marked } from "marked";
import "./SearchCopilot.scss";
import { useContentStrings } from "../../api/hooks/useContentStrings";
import SearchCopilotFeedbackForm from "../SearchCopilotFeedbackForm/SearchCopilotFeedbackForm";
import UfNoResultUI from "../NoResult/UfNoResult";

interface SearchCopilotProps {
  query: string;
}
const SearchCopilot: React.FC<SearchCopilotProps> = ({ query }) => {
  const {
    getSearchCopilot,
    copilotVal,
    loading,
    error: errorCopilot,
  } = useSearchCopilot(query);

  const { getString } = useContentStrings();

  useEffect(() => {
    getSearchCopilot();
  }, []);
  return (
    <>
      {errorCopilot ? (
        <></>
      ) : (
        <div className="copilot-search-container">
          {loading ? (
            <>
              <div className="response-label-header">
                <img
                  className="copilot-logo"
                  src="https://images.marketamerica.com/site/u/responsive/images/logos/uf-copilot-prompt-icon@2x.png"
                  alt="UF Copilot"
                />
                {getString("noResultCopilotSuggestion")}
              </div>
              <div className="response-loading">
                <PureSkeleton />
              </div>
            </>
          ) : (
            <>
              <div className="response-label-header">
                <img
                  className="copilot-logo"
                  src="https://images.marketamerica.com/site/u/responsive/images/logos/uf-copilot-prompt-icon@2x.png"
                  alt="UF Copilot"
                />
                {getString("aiHelpAssistant")}
              </div>
              <div className="response-description-container">
                <div
                  className="response-description"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(
                      marked.parse(copilotVal?.answer || "") as string
                    ),
                  }}
                ></div>
                <SearchCopilotFeedbackForm
                  query={query}
                  questionId={copilotVal.id!.toString()}
                />
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};
export default SearchCopilot;
