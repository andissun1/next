import { Metadata } from 'next';

type Props = {
  params: {
    id: string;
  };
};

async function getData(id: string) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    next: {
      revalidate: 120,
    },
  });
  return await response.json();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const postData = await getData(id);

  return { title: `Post ${postData.title.slice(0, 10)}` };
}

export default async function Post({ params }: Props) {
  const { id } = await params;
  const postData = await getData(id);
  console.log(postData);

  return (
    <div className="flex flex-col gap-3 justify-center items-center">
      <h1>{postData.title}</h1>
      <p className="text-2xl">{postData.body}</p>
    </div>
  );
}
