import type { ReactNode } from "react";
import { themes, defaultThemeSlug } from "../astryx-themes";

const themeName = themes[defaultThemeSlug].name;

export interface DocumentProps {
  title: string;
  description?: string;
  children: ReactNode;
}

const stile: React.CSSProperties = {
  width: "100%",
  height: "100%",
  margin: "0px",
  padding: "0px"
}

export function Document({ title, description, children }: DocumentProps) {
  return (
    <html lang="it" data-astryx-theme={themeName} style={stile}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        {description != null ? (
          <meta name="description" content={description} />
        ) : null}
        <link rel="stylesheet" href="/assets/app.css" />
      </head>
      <body style={stile}>{children}</body>
    </html>
  );
}