import { getPosts } from "@/lib/blog";
import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import PostGrid from "@/components/blog/PostGrid";

/** Three most recent articles — used on the home page. */
export default async function LatestPosts() {
  const [t, posts] = await Promise.all([getDictionary(), getPosts()]);
  if (posts.length === 0) return null;

  return (
    <Section>
      <SectionHeading
        title={t.blog.title}
        text={t.blog.text}
        action={
          <Button href="/blog" variant="outline" size="sm">
            {t.blog.allPosts}
          </Button>
        }
      />
      <PostGrid posts={posts.slice(0, 3)} />
    </Section>
  );
}
