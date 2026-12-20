import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { MailIcon } from "lucide-react";

export const EMAIL = "nealmanocha@gmail.com";

export default function Footer() {
  // current time in Atlanta
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour12: true,
          hour: "numeric",
          minute: "numeric",
          timeZone: "America/New_York",
        }),
      );
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="w-full bg-gradient-to-t from-primary/[3%] to-transparent">
      <div className="container mx-auto flex flex-row items-center justify-between py-6">
        <span className="flex flex-row items-center space-x-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Neal Manocha. Design based on{" "}
            <Link
              href="https://github.com/wendoj/developer-portfolio"
              target="_blank"
              className="text-foreground transition hover:text-primary"
            >
              wendoj&apos;s template
            </Link>
            .
          </p>
          <hr className="hidden h-6 border-l border-muted md:flex" />
          <span className="hidden flex-row items-center space-x-2 md:flex">
            <p className="text-xs text-muted-foreground">Atlanta time:</p>
            <p className="text-sm font-semibold">{time}</p>
          </span>
        </span>
        <Link
          href={`mailto:${EMAIL}`}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          <Button variant={"outline"}>
            <MailIcon className="h-4 w-4 md:mr-2" />
            <span className="hidden md:flex">{EMAIL}</span>
          </Button>
        </Link>
      </div>
      <div className="candy-bar h-1 bg-[radial-gradient(closest-side,hsl(var(--primary)),hsl(var(--secondary)/0.5),transparent)] opacity-60" />
    </footer>
  );
}
