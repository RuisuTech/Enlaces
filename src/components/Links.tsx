import React from "react";

interface Props {
  name: string;
  url: string;
  index?: number;
}

const Links: React.FC<Props> = (props) => {
  const isPlaceholder = props.url === "#";

  return (
    <a
      href={props.url}
      {...(isPlaceholder
        ? { "aria-disabled": true, onClick: (e) => e.preventDefault() }
        : { target: "_blank", rel: "noopener noreferrer" })}
      className="corner"
    >
      {typeof props.index === "number" && (
        <span className="corner-num" aria-hidden="true">
          {String(props.index).padStart(2, "0")}
        </span>
      )}
      <span className="corner-main">
        <span className="corner-url">{props.name}</span>
      </span>
      {isPlaceholder ? (
        <span className="tag-feature">Pronto</span>
      ) : (
        <>
          <svg
            className="corner-arrow"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7" />
            <path d="M8.5 7H17v8.5" />
          </svg>
          <span className="sr-only">(se abre en una pestaña nueva)</span>
        </>
      )}
    </a>
  );
};

export default Links;
