import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import logo from "@/public/assets/logo-horizontal.png";
import { showPrivacy, site } from "./site";

const icons = { facebook: FaFacebookF, instagram: FaInstagram, linkedin: FaLinkedinIn };

export function Footer() {
  return (
    <footer className="border-t border-line bg-white pt-14 pb-[120px]">
      <div className="wrap grid gap-7 nav:grid-cols-[1.4fr_1fr] nav:items-center">
        <div className="text-[0.85rem] text-muted">
          <Image src={logo} alt="Summit Health" sizes="130px" className="mb-3.5 w-[130px]" />
          <p className="mb-[1em]">{site.address}</p>
          <p className="mb-[1em] max-w-[80ch] text-[0.82rem]">
            Dorian&apos;s coaching is educational and doesn&apos;t replace medical advice, diagnosis or treatment. Please
            keep working with your doctor or other healthcare professional.
          </p>
          <p>© {new Date().getFullYear()} Summit Health</p>
        </div>
        <div>
          <div className="mb-[18px] flex flex-wrap gap-[18px] text-[0.92rem] font-semibold text-navy">
            <Link href="/">Home</Link>
            <Link href="/programs">Programs</Link>
            <a href="/application">Apply</a>
            {showPrivacy && <Link href="/privacy">Privacy policy</Link>}
          </div>
          <div className="flex gap-2.5">
            {site.socials.map((s) => {
              const Icon = icons[s.icon];
              return (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener"
                aria-label={s.label}
                className="grid size-11 place-items-center rounded-[14px] bg-ice-soft text-[1.15rem] text-navy transition duration-300 ease-brand hover:-translate-y-[3px] hover:bg-sun-soft"
              >
                <Icon aria-hidden="true" />
              </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
