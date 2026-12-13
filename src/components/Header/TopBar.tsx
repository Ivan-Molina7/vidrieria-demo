import { site } from "@/data/site";

export function TopBar() {
  return (
    <div className="hidden h-8 items-center justify-center bg-ink px-4 text-[0.8125rem] leading-none text-white sm:flex">
      <p>
        Llámenos: {site.phone.display} · WhatsApp {site.whatsapp.display} · {site.address},{" "}
        {site.neighborhood}
      </p>
    </div>
  );
}
