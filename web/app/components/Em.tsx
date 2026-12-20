import { Fragment } from "react";

// Shows text between *stars* with emphasis: "the one move: *which* one to open".
export function Em({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}
