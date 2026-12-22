import { Theme } from "@astryxdesign/core/theme";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { themes, defaultThemeSlug } from "../astryx-themes";
import { Document } from "../components/Document";
import { Stack } from "@astryxdesign/core";
import { Center } from "@astryxdesign/core";
import { Card } from "@astryxdesign/core";

export function NotFoundPage() {
  return (
    <Document title="Pagina non trovata">
      <Theme theme={themes[defaultThemeSlug]}>
        <Stack direction="vertical" vAlign="center" width={"100%"} height={"100%"}>
          <Center axis="horizontal">
            <Card width={270} variant="muted">
              <Stack direction="vertical" gap={1}>
                <Heading level={1}>404</Heading>
                <Text>La pagina che cerchi non esiste.</Text>
                <Link href="/" isStandalone>
                  Torna alla home
                </Link>
              </Stack>
            </Card>
          </Center>
        </Stack>
      </Theme>
    </Document>
  );
}