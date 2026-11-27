import {
  Code2,
  Globe,
  MessageCircle,
  Plug,
  Search,
  ShoppingBag,
  Workflow,
} from "lucide-react";
import type { ServiceIconName } from "@/lib/services";

export function ServiceIcon({
  name,
  className = "h-4 w-4",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  switch (name) {
    case "globe":
      return <Globe className={className} />;
    case "shoppingBag":
      return <ShoppingBag className={className} />;
    case "messageCircle":
      return <MessageCircle className={className} />;
    case "workflow":
      return <Workflow className={className} />;
    case "code":
      return <Code2 className={className} />;
    case "plug":
      return <Plug className={className} />;
    case "search":
      return <Search className={className} />;
  }
}
