import { PrismaHero } from "@/components/ui/prisma-hero";
import { OurStory } from "@/components/sections/our-story";
import { Collective } from "@/components/sections/collective";
import { Workshops } from "@/components/sections/workshops";
import { Programs } from "@/components/sections/programs";
import { Faq } from "@/components/sections/faq";
import { Inquiries } from "@/components/sections/inquiries";
import { SiteFooter } from "@/components/site-footer";

export default function DemoOne() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <main className="flex-1">
        <PrismaHero />
        <OurStory />
        <Collective />
        <Workshops />
        <Programs />
        <Faq />
        <Inquiries />
      </main>
      <SiteFooter />
    </div>
  );
}
