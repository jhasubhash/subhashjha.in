import Image from "next/image";
import type { App } from "@/lib/apps";

export default function AppCard({ app, sizes }: { app: App; sizes: string }) {
  return (
    <a className="app-tile" href={app.url} target="_blank" rel="noopener noreferrer">
      <div className="app-tile-shot">
        {app.image ? (
          <Image src={app.image} alt={`${app.name} on screen`} width={1381} height={861} sizes={sizes} />
        ) : (
          <span aria-hidden="true">{app.name}</span>
        )}
      </div>
      <h3>{app.name}</h3>
      <p>{app.tagline}</p>
      <p className="app-tile-on">{app.platforms}</p>
    </a>
  );
}
