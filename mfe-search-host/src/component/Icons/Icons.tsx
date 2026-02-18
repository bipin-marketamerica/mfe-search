const ThumbsDown: React.FC<{ selected: "1" | "2" | undefined }> = ({
  selected,
}) => (
  <svg
    fill={selected == "2" ? "red" : "none"}
    stroke="currentColor"
    width="25px"
    height="25px"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.27 3H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-2.35l-3.75 6.59a.75.75 0 0 1-1.36-.09L10 15H5a2 2 0 0 1-1.94-2.35l1.27-7A2 2 0 0 1 6.27 3Z"
      stroke-width="1"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M17 4v9M9.56 13H5"
      stroke-width="1"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const ThumbsUp: React.FC<{ selected: "1" | "2" | undefined }> = ({
  selected,
}) => (
  <svg
    fill={selected == "1" ? "green" : "none"}
    stroke="currentColor"
    width="25px"
    height="25px"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    style={{ transform: "scaleX(-1)" }}
  >
    <path
      d="M6.27 21H19a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-2.35l-3.75-6.59a.75.75 0 0 0-1.36.09L10 9H5a2 2 0 0 0-1.94 2.35l1.27 7A2 2 0 0 0 6.27 21Z"
      stroke-width="1"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M17 20V11M9.56 11H5"
      stroke-width="1"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

export { ThumbsUp, ThumbsDown };
