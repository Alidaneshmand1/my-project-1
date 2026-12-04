import { Link } from "react-router-dom";
import "./learning-sidebar.css";
function LearningSidebar({learning , activeId}){
    return (
        <div className="learning-sidebar">
            {learning.map((item) => {
                return <Link   className={`learning-sidebar-link ${item.id === activeId ? "active" : ""}`}to={`/learning/${item.id}`} key={item.id}>{item.name}</Link>
            })}
        </div>
    )
}
export default LearningSidebar