import "./TodoCard.css";

export default function TodoCard() {
  return (
    <div className="card">
      <input
        className="title text"
        type="text"
        placeholder="Start typing the title of the list.."
      />
  );
}
