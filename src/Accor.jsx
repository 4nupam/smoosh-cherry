import { useState } from "react";

export default function Accor() {
  const Data = [
    {
      id: 1,
      title: "What is React?",
      content:
        "React is a JavaScript library used for building user interfaces.",
    },
    {
      id: 2,
      title: "What is a Hook in React?",
      content:
        "Hooks allow you to use state and lifecycle features in functional components.",
    },
    {
      id: 3,
      title: "What is useState?",
      content:
        "useState is a React hook that lets you add state to functional components.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const handle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {Data.map((item, index) => (
        <div key={item.id}>
          <h3>{item.title}</h3>

          {openIndex === index && <p>{item.content}</p>}

          <button onClick={() => handle(index)}>
            {openIndex === index ? "Close" : "Open"}
          </button>
        </div>
      ))}
    </>
  );
}
