import Magnetic from "../components/Magnetic";
export default function NotFound() {
  return (
    <section className="wrap page pb-28">
      <h1 className="display h1">This page doesn’t exist</h1>
      <div className="mt-8"><Magnetic to="/" className="pill-dark">Go to the home page</Magnetic></div>
    </section>
  );
}
