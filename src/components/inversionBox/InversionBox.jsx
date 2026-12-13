
import { useEffect, useState } from "react";
import "./InversionBox.css";

const InversionBox = ({ size = 280 }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const updateDevice = () => {
      setDesktop(media.matches);
      if (!media.matches) setVisible(false);
    };

    updateDevice();
    media.addEventListener("change", updateDevice);

    const handleMouseMove = (e) => {
      if (!media.matches || e.pointerType !== "mouse") {
        setVisible(false);
        return;
      }

      const target = e.target;

      const activeArea =
        target instanceof Element &&
        target.closest("[data-inversion-area]");

      if (!activeArea) {
        setVisible(false);
        return;
      }

      setPosition({
        x: e.clientX,
        y: e.clientY,
      });

      setVisible(true);
    };

    const hideBox = () => setVisible(false);

    document.addEventListener("pointermove", handleMouseMove);
    window.addEventListener("blur", hideBox);

    return () => {
      document.removeEventListener("pointermove", handleMouseMove);
      window.removeEventListener("blur", hideBox);
      media.removeEventListener("change", updateDevice);
    };
  }, []);

  if (!desktop) return null;

  return (
    <div
      className={`inversion-box ${visible ? "visible" : ""}`}
      style={{
        left: position.x,
        top: position.y,
        width: size,
        height: size,
      }}
      aria-hidden="true"
    >
      <span className="lens-corner top-left" />
      <span className="lens-corner top-right" />
      <span className="lens-corner bottom-left" />
      <span className="lens-corner bottom-right" />
    </div>
  );
};

export default InversionBox;
