import { renderToString } from "react-dom/server";
import { PostPage } from "./pages/PostPage";
import { IndexPage } from "./pages/IndexPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import type { Post, PageLink } from "./lib/posts";

const DOCTYPE = "<!doctype html>";

export function renderPostPage(post: Post, pages: PageLink[]): string {
  return DOCTYPE + renderToString(<PostPage post={post} pages={pages} />);
}

export function renderIndexPage(posts: Post[]): string {
  return DOCTYPE + renderToString(<IndexPage posts={posts} />);
}

export function renderNotFoundPage(): string {
  return DOCTYPE + renderToString(<NotFoundPage />);
}