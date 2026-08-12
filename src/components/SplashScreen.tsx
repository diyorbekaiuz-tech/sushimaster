import { useEffect, useState } from "react";
import { brand } from "@/data/sushi";

export function SplashScreen() {
  const [hidden, setHidden] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 800);
    const t2 = setTimeout(() => setHidden(true), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => setHidden(true)}
      className={`splash-root ${leaving ? "splash-leaving pointer-events-none" : ""}`}
    >
      <div className="splash-glow" />
      <div className="splash-inner">
        <img src={brand.logo} alt="" className="splash-logo" />
        <div className="splash-slogan">{brand.tagline}</div>
        <div className="splash-bar">
          <span />
        </div>
      </div>
    </div>
  );
}
