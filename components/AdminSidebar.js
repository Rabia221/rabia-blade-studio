import Link from "next/link";

export default function AdminSidebar() {
  return (
    <div style={styles.sidebar}>
      <h2>Admin Panel</h2>

      <Link href="/admin">Dashboard</Link>
      <Link href="/services">Services</Link>
      <Link href="/booking">Bookings</Link>
      <Link href="/reviews">Reviews</Link>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "200px",
    height: "100vh",
    background: "#131516",
    color: "white",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    padding: "20px",
  },
};