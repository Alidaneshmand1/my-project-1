import { useParams } from "react-router-dom";
import { learningData } from "./learning-data";

function LearningPage() {
  const { id } = useParams();

  const article = learningData.find((item) => item.id === Number(id));

  if (!article) {
    return <p>Article not found!</p>;
  }
  return (
    <div className="learning-page">
      <h1>{article.title}</h1>
      <p>{article.content}</p>
    </div>
  );
}
export default LearningPage;
