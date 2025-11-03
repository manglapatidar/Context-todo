import React, { useContext } from "react";
import Card from "./Card";
import TodoContext from "../context/TodoContext";

const CardContainer = () => {

  const { todos } = useContext(TodoContext)

  return (
    <div className="border border-gray-200 p-5 rounded-md grid grid-cols-1 md:grid-cols-3 gap-4">
      {
        todos.map(todo => <Card key={todo.id} todo={todo} />)
      }
    </div>
  );
};

export default CardContainer;
