export default function Contact({ email, phone }) {
  return (
    <section style={{ padding: "40px", background: "#ddd" }}>
      <h2>Contact Us</h2>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
    </section>
  );
}
