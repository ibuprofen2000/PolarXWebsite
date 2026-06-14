import { useGlobalInteractions } from "@/hooks/useInteractive";
import { useLanyard } from "@/hooks/useLanyard";
import { AuroraBackground } from "@/components/AuroraBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Topbar } from "@/components/Topbar";
import { SiteHero } from "@/components/SiteHero";
import { DiscordStatus } from "@/components/DiscordStatus";
import { Skills } from "@/components/Skills";
import { Presence } from "@/components/Presence";
import { Portfolio } from "@/components/Portfolio";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ChatBot } from "@/components/ChatBot";

const DISCORD_ID = "998305198533509152";

export default function App() {
  useGlobalInteractions();
  const lanyard = useLanyard(DISCORD_ID);

  return (
    <>
      <AuroraBackground />
      <ScrollProgress />
      <Topbar />
      <SiteHero />
      <main className="page" id="top">
        <DiscordStatus data={lanyard} />
        <Skills />
        <Presence data={lanyard} />
        <Portfolio />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
