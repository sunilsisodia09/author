
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { books } from "@/data/books";

type Props = {
  params: Promise<{ slug: string }>;
};

function BookLoading() {
  return (
    <main className="min-h-screen grid place-items-center">
      <p>Loading book details...</p>
    </main>
  );
}

async function BookDetailsContent({ params }: Props) {
  const { slug } = await params;

  const book = books.find((item) => item.slug === slug);

  if (!book) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f8f6f1] px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/books"
          className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-[#74243a] hover:gap-3 transition-all"
        >
          <ArrowLeft size={17} />
          Back to Books
        </Link>

        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[420px] overflow-hidden bg-white shadow-xl">
            <Image
              src={book.image}
              alt={book.title}
              fill
              priority
              sizes="(max-width: 768px) 90vw, 420px"
              className="object-contain p-5"
            />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c5a16a]">
              Featured Publication • {book.year}
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-tight text-[#35232a] md:text-6xl">
              {book.title}
            </h1>

            <p className="mt-7 text-base leading-8 text-[#71666a]">
              {book.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={book.buyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#74243a] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#35232a]"
              >
                Buy This Book
                <ExternalLink size={17} />
              </a>

              <Link
                href="/books"
                className="inline-flex items-center border border-[#74243a] px-7 py-4 text-xs font-bold uppercase tracking-widest text-[#74243a] transition hover:bg-[#74243a] hover:text-white"
              >
                Explore Books
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function BookDetailsPage({ params }: Props) {
  return (
    <Suspense fallback={<BookLoading />}>
      <BookDetailsContent params={params} />
    </Suspense>
  );
}
