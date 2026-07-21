import { useState } from "react";
import "./assets/index.css";
import { Logo } from "./Logo";
import { Form } from "./Form";
import { PackingList } from "./PackingList";
import { Stats } from "./Stats";

function App() {
  const [items, setItem] = useState([]);

  function hanndleAddItem(item) {
    setItem((items) => [...items, item]);
  }
  function handdleDeletItem(id) {
    setItem((items) => items.filter((item) => item.id !== id));
  }
  function handdleToggleItem(id) {
    setItem((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }
  return (
    <div className="app">
      <Logo />
      <Form onAddItem={hanndleAddItem} />
      <PackingList
        items={items}
        onToggleItem={handdleToggleItem}
        onDeletItem={handdleDeletItem}
      />
      <Stats items={items} />
    </div>
  );
}

export default App;
