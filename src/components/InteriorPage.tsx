import type { ReactNode } from "react";
import { ProvenResults } from "./ProvenResults.tsx";

interface InteriorPageProps {
  heading: string;
  /** WordPress post id, kept so the `#post-N` ids in the markup stay stable. */
  postId: number;
  children: ReactNode;
}

export function InteriorPage({ heading, postId, children }: InteriorPageProps) {
  return (
    <>
      <div id="intHead">
        <h2>{heading}</h2>
      </div>

      <div id="intRight">
        <ProvenResults />
      </div>

      <div id="intLeft">
        <div className="post" id={`post-${postId}`}>
          {children}
        </div>
      </div>

      <div className="clear" />
    </>
  );
}
