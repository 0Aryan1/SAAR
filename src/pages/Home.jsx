import {
  Hero,
  Marquee,
  CollectionTabs,
  RefillExplainer,
} from "../components/sections";
import { Button, Eyebrow, Reveal } from "../components/ui";
export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <CollectionTabs />
      <Reveal className="px-5 py-20">
        <div className="mx-auto max-w-6xl border border-gold/30 bg-[radial-gradient(circle_at_80%_20%,rgba(201,169,110,.15),transparent_35%)] p-8 md:p-16">
          <Eyebrow>Scent finder · Four questions</Eyebrow>
          <h2 className="max-w-3xl font-display text-5xl md:text-7xl">
            Your identity leaves clues.
          </h2>
          <p className="my-7 max-w-md text-sm leading-7 text-ivory/70">
            Tell us how you move through the world. We will reveal the
            composition that moves with you.
          </p>
          <Button to="/quiz">Begin the ritual</Button>
        </div>
      </Reveal>
      <RefillExplainer />
    </>
  );
}
