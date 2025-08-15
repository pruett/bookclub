import { CurrentlyReadingSection } from "@/components/currently-reading/server";
import { PastReadsSection } from "@/components/past-reads/server";

export default function Page() {
  return (
    <div>
      <CurrentlyReadingSection />

      <PastReadsSection />
    </div>
  );
}
