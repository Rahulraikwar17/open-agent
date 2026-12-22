import { useCallback, useEffect, useRef } from "react";

const useBackgroundDoneTitle = () => {
  const originalTitle = useRef(document.title);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        document.title = originalTitle.current;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.title = originalTitle.current;
    };
  }, []);

  const markResponseDone = useCallback(() => {
    if (document.visibilityState === "hidden") {
      document.title = `(1) ${originalTitle.current}`;
    }
  }, []);

  return markResponseDone;
};

export default useBackgroundDoneTitle;
