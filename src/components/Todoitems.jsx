import Todoitem from "./Todoitem";

const todoitems = ({ todoList }) => {
  return (
    <div className="items-container">
        {todoList.map((item, index) => (
            <Todoitem key={index} todo={item.todo} date={item.dueDate} />
        ))}
    </div>
  );
};
export default todoitems;