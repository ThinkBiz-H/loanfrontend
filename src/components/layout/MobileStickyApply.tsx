import { useLocation } from "react-router-dom";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function MobileStickyApply() {
  const location = useLocation();
  if (location.pathname === "/apply") return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-white/97 backdrop-blur-none px-4 py-3 shadow-[0_-4px_16px_rgba(10,37,64,0.08)]">
      <ButtonLink to="/apply" size="md" className="w-full">
        Check My Rate
        <ArrowRight className="h-4 w-4" />
      </ButtonLink>
    </div>
  );
}
