import { useEffect, useState } from "react";
import { PORTRAITS } from "./data/portraits";
import Gallery from "./components/Gallery";
import PortraitView from "./components/PortraitView";

function getPortraitIdFromHash() {
  const match = window.location.hash.match(/^#\/image\/(\d+)$/);
  return match ? match[1] : null;
}

export default function App() {
  const [portraitId, setPortraitId] = useState(getPortraitIdFromHash);

  useEffect(() => {
    const onHashChange = () => setPortraitId(getPortraitIdFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const activePortrait = portraitId
    ? PORTRAITS.find((p) => p.id === portraitId) || null
    : null;

  useEffect(() => {
    if (activePortrait) {
      document.body.classList.remove("gallery-page");
    } else {
      document.body.classList.add("gallery-page");
      document.title = "For Sreeparna ♡";
    }
  }, [activePortrait]);

  if (activePortrait) {
    return <PortraitView key={activePortrait.id} portrait={activePortrait} />;
  }

  return <Gallery />;
}
