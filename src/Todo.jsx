import { useState } from "react";

export default function Todo() {
  const [data, setData] = useState([]);
  const [edit, setEdit] = useState(null);
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!query) {
      alert("Please enter something");
      return;
    }

    if (edit !== null) {
      const updated = data.map((item, index) =>
        index === edit ? query : item
      );
      setData(updated);
      setEdit(null);
    } else {
      setData([...data, query]);
    }

    setQuery("");
  };

  const editIn = (index) => {
    setQuery(data[index]);
    setEdit(index);
  };

  const deleteH = (index) => {
    const update = data.filter((_, i) => i !== index);
    setData(update);
  };

  return (
    <>
      <h2>Todo List</h2>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Add todo"
      />

      <button onClick={handleSubmit}>{edit !== null ? "Update" : "Add"}</button>

      <ul>
        {data.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => editIn(index)}>Edit</button>
            <button onClick={() => deleteH(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
