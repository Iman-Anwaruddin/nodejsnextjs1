// pages/index.js
import Link from "next/link";

export default function Contact() {
  return (
    <div>
      <h1>Contact</h1>
      <Link href="/">Back to Home</Link>
      <Link href="/about">Go to About page</Link>
    </div>
  );
}
