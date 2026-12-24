import type { ReactNode } from "react";

export default function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="page-head">
      <div>
        <h1 className="home-title">IELTS Live</h1>
        <p className="page-text">Computer-delivered IELTS practice</p>
      </div>
      {children}
    </header>
  );
}
