import manifest from "../../content/apps.json";

export type App = {
  name: string;
  tagline: string;
  description: string;
  platforms: string;
  stack: string;
  url: string;
  source?: string;
  image?: string;
  install?: string;
  draft?: boolean;
};

/** Published apps, in the order they appear in content/apps.json. */
export function getApps(): App[] {
  return (manifest as App[]).filter((app) => !app.draft);
}
