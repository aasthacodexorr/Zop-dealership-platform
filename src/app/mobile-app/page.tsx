import type { Metadata } from "next";
import { ModulePageTemplate } from "@/components/sections/module-page-template";
import { MODULES_CONFIG } from "@/data/modules";

const config = MODULES_CONFIG["mobile-app"];

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function MobileAppPage() {
  return <ModulePageTemplate config={config} />;
}
