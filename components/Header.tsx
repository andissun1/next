import Link from 'next/link';

export const Header = () => {
  return (
    <header className="h-[100px] bg-amber-900 text-white flex justify-center items-center gap-3">
      <Link href="/">Home</Link>
      <Link href="/blog">Blog</Link>
      <Link href="/about">About</Link>
    </header>
  );
};
