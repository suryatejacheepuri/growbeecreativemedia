import dynamic from "next/dynamic";

export const HeroStageLazy = dynamic(
  () =>
    import("@/components/visual/HeroStage").then((mod) => ({
      default: mod.HeroStage,
    })),
  {
    loading: () => (
      <div className="hero-stage hero-stage--placeholder" aria-hidden>
        <div className="hero-stage__placeholder-phone" style={{ ["--i" as string]: 0 }} />
        <div className="hero-stage__placeholder-phone" style={{ ["--i" as string]: 1 }} />
        <div className="hero-stage__placeholder-phone" style={{ ["--i" as string]: 2 }} />
      </div>
    ),
  },
);