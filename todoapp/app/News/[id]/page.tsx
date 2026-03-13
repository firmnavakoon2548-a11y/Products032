import { notFound } from "next/navigation";

type Props = {
  params: {
    id: string;
  };
};

const NewsPageDetail = async ({ params }: Props) => {
  const newsList = [
    { id: 1, title: "News One" },
    { id: 2, title: "News Two" },
    { id: 3, title: "News Three" },
  ];

  const { id } = params;
  const news = newsList.find((item) => item.id === Number(id));

  // 👉 ถ้า id ไม่อยู่ในรายการ
  if (!news) {
    notFound();
  }

  // ทำให้ช้า 1 วินาที
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return (
    <div>
      <h1>{news.title}</h1>
      <p>News ID: {id}</p>
    </div>
  );
};

export default NewsPageDetail;
