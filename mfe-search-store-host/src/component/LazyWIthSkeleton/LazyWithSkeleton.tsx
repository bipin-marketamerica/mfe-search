import React, {
  Suspense,
  useEffect,
  useState,
  useRef,
  lazy,
  ComponentType,
  LazyExoticComponent,
  ComponentProps,
} from "react";
import { SKELETON_PADDING } from "../../utils/helpers";

type LazyWithMountProps<T> = ComponentProps<any> & {
  onMount?: () => void;
};

export function withLazySkeleton<T extends ComponentType<any>>(
  loader: () => Promise<{ default: T }>,
  skeleton: React.ReactNode,
  isLoading: boolean
) {
  const LazyComponent: LazyExoticComponent<T> = lazy(loader);
  return (props: LazyWithMountProps<T>) => {
    const [isMounted, setIsMounted] = useState(false);

    const onMount = () => {
      setIsMounted(true);
    };

    console.log("something is happening", isLoading, isMounted);

    return (
      <>
        <Suspense fallback={<div style={SKELETON_PADDING}>{skeleton}</div>}>
          {(isLoading || !isMounted) && (
            <div style={SKELETON_PADDING}>{skeleton}</div>
          )}
          {!isLoading && (
            <LazyComponent {...props} onMount={onMount} isLoading={isLoading} />
          )}
        </Suspense>
      </>
    );
  };
}
