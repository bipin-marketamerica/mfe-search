declare global {
  interface Window {
    FS: {
      getCurrentSessionURL: () => string;
    };
  }
}
export {};
