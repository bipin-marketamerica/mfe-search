import React from "react";
import { useContentStrings } from "../../api/hooks/useContentStrings";

interface ErrorWrapperProps {
  error: any;
  title: string;
  children: React.ReactNode;
}
const ErrorWrapper: React.FC<ErrorWrapperProps> = ({
  error,
  title,
  children,
}) => {
  const { getString } = useContentStrings();
  console.log("Error", error);
  return (
    <>
      {error ? (
        <p
          style={{
            padding: "30px",
            fontSize: "1rem",
            color: "#666",
          }}
        >
          {getString("errorLoadingContent")?.replace("[0]", title)}
        </p>
      ) : (
        <>{children}</>
      )}
    </>
  );
};
export default ErrorWrapper;
