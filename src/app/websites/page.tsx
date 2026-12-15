import type { Metadata } from "next";
import { ModulePageTemplate } from "@/components/sections/module-page-template";
import { MODULES_CONFIG } from "@/data/modules";

const config = MODULES_CONFIG.websites;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function WebsitesPage() {
  return <ModulePageTemplate config={config} />;
}
