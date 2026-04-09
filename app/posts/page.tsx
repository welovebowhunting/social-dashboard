import { PageHeader } from "@/components/PageHeader";
import { PostsTable } from "@/components/PostsTable";
import { Section } from "@/components/Section";
import { getChannels, getPosts } from "@/lib/api";

export default async function PostsPage() {
  const [posts, channels] = await Promise.all([getPosts(), getChannels()]);

  return (
    <>
      <PageHeader
        title="Bài đăng"
        description="Xem và quản lý tất cả bài đăng trên các kênh"
        action={<button className="btn-primary">+ Tạo bài đăng</button>}
      />

      <Section title={`Tất cả bài đăng (${posts.length})`}>
        <PostsTable posts={posts} channels={channels} />
      </Section>
    </>
  );
}
