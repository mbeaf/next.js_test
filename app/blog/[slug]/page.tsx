import { useParams } from "next/navigation";
export default function BlogDetail({ params }: { param: { slug: string } }) {
  return (
    <div>
      <h2>Blog Details Page !</h2>
      <div>{params.slug}</div>
    </div>
  );
}
