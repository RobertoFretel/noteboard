import { Theme } from "@astryxdesign/core/theme";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Markdown } from "@astryxdesign/core/Markdown";
import { Center } from "@astryxdesign/core";
import { Stack } from "@astryxdesign/core";
import { themes, defaultThemeSlug } from "../astryx-themes";
import { Document } from "../components/Document";
import { SiteNav } from "../components/SiteNav";
import { formatDate, type Post, type PageLink } from "../lib/posts";

export interface PostPageProps {
  post: Post;
  pages: PageLink[];
}

export function PostPage({ post, pages }: PostPageProps) {
  const date = formatDate(post.date);
  return (
    <Document title={post.title}>
      <Theme theme={themes[defaultThemeSlug]}>
        <AppShell sideNav={<SiteNav pages={pages} currentSlug={post.slug} />}>
          <header style={{ height: 20, width: "100%" }}></header>
          <Center axis="horizontal" width="100%">
            <Stack direction="vertical" gap={3} style={{ minWidth: "50%" }}>
              <Stack>
                <Heading level={1}>{post.title}</Heading>
                {date != null ? (
                  <Text type="supporting" color="secondary">
                    {date}
                  </Text>
                ) : null}
              </Stack>
              <Stack>
                <Markdown>{post.markdown}</Markdown>
              </Stack>
            </Stack>
          </Center>
          <footer style={{ height: 60, width: "100%" }}></footer>
        </AppShell>
      </Theme>
    </Document>
  );
}