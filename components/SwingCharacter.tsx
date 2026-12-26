export default function SwingCharacter() {
  return (
    <div className="flex justify-center md:justify-end shrink-0">
      <div
        className="relative w-72 md:w-80"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 80% at 50% 45%, black 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 80% at 50% 45%, black 45%, transparent 100%)",
        }}
      >
        <video
          src="/swing.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full"
          style={{ objectFit: "contain" }}
        />
      </div>
    </div>
  )
}
