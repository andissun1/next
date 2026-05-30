import Link from 'next/link';

async function getData() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    next: {
      revalidate: 10,
    },
  });

  if (!response.ok) throw new Error('Error!');

  return (await response.json()) as [{ id: string; title: string }];
}

export default async function Blog() {
  const posts = await getData();

  return (
    <>
      <h1>Blog</h1>
      <ul className="flex flex-col list-disc w-[50%]">
        {posts.map((post: { id: string; title: string }) => {
          return (
            <li key={post.id}>
              <Link href={`/blog/${post.id}`}>{post.title}</Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
