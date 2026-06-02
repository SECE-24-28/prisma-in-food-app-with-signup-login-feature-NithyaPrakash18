import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <h2>Food Ordering System</h2>

      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>

        <li>
          <Link href="/cart">Cart</Link>
        </li>
      </ul>

      <hr />
    </nav>
  );
}