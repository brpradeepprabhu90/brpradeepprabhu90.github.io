export default function FilmGrainOverlay() {
  return (
    <>
      {/* Subtle tactile analog film grain */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-[5] opacity-[0.032] mix-blend-overlay dark:opacity-[0.048]"
      />
      {/* Delicate cinematic edge vignette (dark mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[4] hidden bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(5,8,17,0.62)_100%)] dark:block"
      />
    </>
  );
}
