
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getDataLearning } from "../api/api";
import LearningSidebar from "./learning-sidebar";

function LearningPage() {
  const { id } = useParams();

  const {data : learning , isPending , isError } = useQuery({
    queryKey: ["learning"],
    queryFn: getDataLearning,
  });

  if (isPending) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error loading data!</p>;
  }

  const article = learning.find(
    (item) => item.id === Number(id)
  );

  if (!article) {
    return <p>Article not found!</p>;
  }

  return (
    <div className="learning-page">
      <LearningSidebar learning={learning} activeId={Number(id)}  />

      <div className="learning-content">
        <h1>{article.name}</h1>
        <p>{article.description}</p>
      </div>
    </div>
  );
}

export default LearningPage;
