"use client";

import Link from "next/link";

type Props = {
  tipAmount: number;
  total: number;
};

export default function ResultDisplay({ tipAmount, total }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-pink-200 p-4 rounded text-center">
        <p className="text-xl">Tip Total</p>
        <p className="text-3xl font-bold">{tipAmount}</p>
      </div>

      <div className="bg-pink-300 p-4 rounded text-center">
        <p className="text-xl">Bill Total</p>
        <p className="text-4xl font-bold">{total}</p>
      </div>
    </div>
  );
}
const NewsPage = () => {
  const newsList = [
    { id: 1, title: "News One" },
    { id: 2, title: "News Two" },
    { id: 3, title: "News Three" },
  ];
  return (
    <div>
      <h1>News Page</h1>
      <ul>
        {newsList.map((news) => (
          <li key={news.id}>
            <Link href={`/news/${news.id}`}>{news.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default NewsPage;
