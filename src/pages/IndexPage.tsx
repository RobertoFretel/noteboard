import { Theme } from "@astryxdesign/core/theme";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { List, ListItem } from "@astryxdesign/core/List";
import { themes, defaultThemeSlug } from "../astryx-themes";
import { Document } from "../components/Document";
import { SiteNav } from "../components/SiteNav";
import { formatDate, type Post } from "../lib/posts";
import { Center, Stack } from "@astryxdesign/core";

export interface IndexPageProps {
  posts: Post[];
}

export function IndexPage({ posts }: IndexPageProps) {
  return (
    <Document title="Noteboard" description="Le mie note.">
      <Theme theme={themes[defaultThemeSlug]}>
        <AppShell sideNav={<SiteNav pages={posts} />}>
          <header style={{ height: 20, width: "100%" }}></header>
          <Center axis="horizontal" width="100%">
            <Stack direction="vertical" gap={0} style={{ minWidth: "50%" }}>
              <Heading level={1}>Noteboard</Heading>
              <Text type="supporting" color="secondary">
                Le mie note.
              </Text>
              <List hasDividers>
                {posts.map((post) => (
                  <ListItem
                    key={post.slug}
                    href={post.url}
                    label={post.title}
                    description={formatDate(post.date)}
                  />
                ))}
              </List>
            </Stack>
          </Center>
        </AppShell>
      </Theme>
    </Document>
  );
}