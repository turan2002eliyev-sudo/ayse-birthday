import Envelope from "../components/Envelope";
import { birthdayConfig as c } from "../config/birthdayConfig";

export default function Intro({ onTap, onOpened }: { onTap: () => void; onOpened: () => void }) {
  return (
    <section className="screen">
      <Envelope text={c.intro.text} button={c.intro.button} onTap={onTap} onOpened={onOpened} />
    </section>
  );
}
