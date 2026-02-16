import "./navbar.css";

interface NavbarProps {
  source: "binance" | "hyperliquid";
  onChangeSource: (v: "binance" | "hyperliquid") => void;
}

export default function Navbar({ source, onChangeSource }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="wrapper-logo">
        <img src="/Nexion White.png" alt="Nexion Logo" />
        <span className="title-logo">Nexion Screener</span>
      </div>

      <div className="wrapper-source-data">
        <div className="btn-radio-wrapper">
          <button
            className={`btn-radio source-data ${source === "binance" ? "active" : ""}`}
            onClick={() => onChangeSource("binance")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
            >
              <path d="m16.624 13.92l2.717 2.716l-7.353 7.353l-7.352-7.352l2.717-2.717l4.636 4.66l4.635-4.66zm4.637-4.636L24 12l-2.715 2.716L18.568 12l2.693-2.716zm-9.272 0l2.716 2.692l-2.717 2.717L9.272 12l2.716-2.715zm-9.273 0L5.41 12l-2.692 2.692L0 12l2.716-2.716zM11.99.01l7.352 7.33l-2.717 2.715l-4.636-4.636l-4.635 4.66l-2.717-2.716L11.989.011z" />
            </svg>
            <span>Binance</span>
          </button>

          <button
            className={`btn-radio source-data ${source === "hyperliquid" ? "active" : ""}`}
            onClick={() => onChangeSource("hyperliquid")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 144 144"
            >
              <path d="M144 71.6991C144 119.306 114.866 134.582 99.5156 120.98C86.8804 109.889 83.1211 86.4521 64.116 84.0456C39.9942 81.0113 37.9057 113.133 22.0334 113.133C3.5504 113.133 0 86.2428 0 72.4315C0 58.3063 3.96809 39.0542 19.736 39.0542C38.1146 39.0542 39.1588 66.5722 62.132 65.1073C85.0007 63.5379 85.4184 34.8689 100.247 22.6271C113.195 12.0593 144 23.4641 144 71.6991Z" />
            </svg>
            <span>Hyperliquid</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
