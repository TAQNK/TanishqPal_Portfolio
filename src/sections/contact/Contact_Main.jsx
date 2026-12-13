import "./Contact_Main.css";

const Contact_Main = ({ setCurrentPage }) => {
  return (
    <div className="contact-main">
      <div className="contact-top" data-inversion-area>
        <svg
          viewBox="0 0 200 200"
          className="overflow-visible h-52 w-52 sm:h-64 sm:w-64"
          aria-hidden="false"
        >
          <circle
            cx="100"
            cy="100"
            r="88"
            fill="var(--ca-yellow)"
            stroke="var(--ca-ink)"
            stroke-width="3"
          ></circle>
          <circle
            cx="56"
            cy="120"
            r="12"
            fill="var(--ca-magenta)"
            opacity="0.45"
          ></circle>
          <circle
            cx="144"
            cy="120"
            r="12"
            fill="var(--ca-magenta)"
            opacity="0.45"
          ></circle>
          <g className="ca-blink">
            <rect
              x="65"
              y="68"
              width="16"
              height="42"
              rx="8"
              fill="var(--ca-ink)"
            ></rect>
            <rect
              x="119"
              y="68"
              width="16"
              height="42"
              rx="8"
              fill="var(--ca-ink)"
            ></rect>
          </g>
          <path
            d="M62 130 Q100 172 138 130"
            fill="none"
            stroke="var(--ca-ink)"
            stroke-width="6"
            stroke-linecap="round"
          ></path>
        </svg>
        <h1>Lets Talk</h1>
        <p>
          Got a project, a hard problem, or just want to say hi? Send it over. I
          read every message.
        </p>
      </div>
      <div className="contact-bottom">
        <div
          className="contact-box"
          onClick={() => {
            setCurrentPage("Contact");
          }}
        >
          <p>Lets make something together. </p>
          <h1>Contact</h1>
          <button>Drop a line</button>
        </div>
      </div>
    </div>
  );
};

export default Contact_Main;
