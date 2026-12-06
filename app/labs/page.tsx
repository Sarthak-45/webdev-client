import Link from "next/link";
export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <p><strong>Sarthak Vikas Sonawane</strong></p>
      <p>
        <Link href="https://github.com/Sarthak-45/webdev-client" id="wd-github">
          https://github.com/Sarthak-45/webdev-client
        </Link>
      </p>
      <p>
        <Link href="https://github.com/Sarthak-45/webdev-server" id="wd-github-server">
          https://github.com/Sarthak-45/webdev-server
        </Link>
      </p>
      <p>
        <Link href="https://webdev-server-1-21o7.onrender.com" id="wd-render-server">
          https://webdev-server-1-21o7.onrender.com
        </Link>
      </p>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">Lab 4: Client State</Link>
        </li>
        <li>
          <Link href="/labs/lab5" id="wd-lab5-link">Lab 5: Express REST APIs</Link>
        </li>
        <li>
          <Link href="/labs/lab6" id="wd-lab6-link">Lab 6: MongoDB</Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">Kambaz</Link>
        </li>
      </ul>
    </div>
  );
}
