import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <h1>About Us</h1>

        <p>
          Rabia Blade Studio is a premium modern salon providing
          professional haircuts and styling services.
        </p>
      </div>

      <Footer />
    </>
  );
}