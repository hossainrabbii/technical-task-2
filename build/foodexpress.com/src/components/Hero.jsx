export default function Hero({ title, tagline }) {
  return (
    <section style={{ padding: "40px", background: "#f5f5f5" }}>
      <h1>{title}</h1>
      <p>{tagline}</p>
    </section>
  );
}
