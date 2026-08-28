import { About } from "@/components/sections/About";
import { ChapterEnterprise } from "@/components/sections/ChapterEnterprise";
import { ChapterHardware } from "@/components/sections/ChapterHardware";
import { ChapterOrigin } from "@/components/sections/ChapterOrigin";
import { ChapterProducts } from "@/components/sections/ChapterProducts";
import { Contact } from "@/components/sections/Contact";
import { Contents } from "@/components/sections/Contents";
import { Ending } from "@/components/sections/Ending";
import { Hero } from "@/components/sections/Hero";
import { MySecureSendShowcase } from "@/components/sections/MySecureSendShowcase";
import { Numbers } from "@/components/sections/Numbers";
import { ProjectIndex } from "@/components/sections/ProjectIndex";
import { StickItShowcase } from "@/components/sections/StickItShowcase";
import { WhatsNext } from "@/components/sections/WhatsNext";
import { ClaudeScene } from "@/components/scene/ClaudeScene";
import { WorkflowEvidence } from "@/components/scene/WorkflowEvidence";
import { PhysicalScene } from "@/components/scene/PhysicalScene";
import { Marquee } from "@/components/Marquee";
import { TICKER } from "@/lib/site";

/**
 * The film.
 *
 * V3's structural change: the page is no longer sections that animate, it is
 * seven pinned scenes with breathing room between them, and each chapter's
 * exit is the next chapter's material. The hero's field compresses into the
 * thesis waveform; the model's answer becomes enterprise data; the enterprise
 * assembles the agent platform; the platform's builder turns out to be an AI
 * workflow; the workflow's files assemble a product; the product's document
 * needs securing; the secured product turns out to be running on a physical
 * monitor on a real desk. One material, promoted through one career.
 *
 * The archive stays at the back, calm on purpose. The homepage is the film;
 * the case studies are the reading.
 */
export default function Home() {
  return (
    <>
      {/* 00 */}
      <Hero />

      {/* The map. Six chapters, one hook each; also the fast exit for anyone
          who came for the archive rather than the story. */}
      <Contents />

      <div className="border-y border-line">
        <Marquee items={TICKER} />
      </div>

      {/* 01, the degree and the hinge */}
      <ChapterOrigin />

      {/* 02, rotations → platform → the break → the receipt */}
      <ChapterEnterprise />

      {/* The receipts panel, once the enterprise has earned them. */}
      <Numbers />

      {/* 02d, how the building actually happens */}
      <ClaudeScene />
      <WorkflowEvidence />

      {/* 03, ownership, then the two products */}
      <ChapterProducts />
      <StickItShowcase />
      <MySecureSendShowcase />

      {/* The pull-back out of the glass. */}
      <PhysicalScene />

      {/* 04, the bench */}
      <ChapterHardware />

      {/* 05 */}
      <About />

      {/* 06, the index at the back */}
      <ProjectIndex />

      <WhatsNext />
      <Ending />
      <Contact />
    </>
  );
}
