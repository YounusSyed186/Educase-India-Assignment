import { type ReactNode, useEffect, useState } from "react";

const DESIGN_WIDTH = 375;
const DESIGN_HEIGHT = 812;

function getViewportScale() {
  const scaleX = window.innerWidth / DESIGN_WIDTH;
  const scaleY = window.innerHeight / DESIGN_HEIGHT;
  const scale = Math.min(scaleX, scaleY, 1);

  return scale;
}

type MobileViewportProps = {
  children: ReactNode;
};

function MobileViewport({ children }: MobileViewportProps) {
  const [scale, setScale] = useState(getViewportScale);

  useEffect(() => {
    const handleResize = () => {
      setScale(getViewportScale());
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <main className="mobileViewport" aria-label="PopX mobile app preview">
      <section
        className="mobileFrame"
        style={{ transform: `scale(${scale})` }}
        aria-label="PopX application"
      >
        {children}
      </section>
    </main>
  );
}

export default MobileViewport;
