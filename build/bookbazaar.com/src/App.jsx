import { useEffect, useState } from "react";
import Hero from "./components/Hero";
import Contact from "./components/Contact";

export default function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <Hero title={data.title} tagline={data.description} />
      <Contact phone={data.phone} address={data.address} />
    </div>
  );
}
