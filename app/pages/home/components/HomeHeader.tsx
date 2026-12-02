import AuthControl from "~/components/AuthControl";
import { InsideLabBrand } from "~/components/inside-lab-brand";
import { useAuth } from "~/lib/auth";

export default function HomeHeader() {
  const { user } = useAuth();

  return (
    <header className="home-header home-reveal">
      <InsideLabBrand area="Lab Belajar" />
      <nav className="home-nav" aria-label="Navigasi utama">
        <a href="#cara-belajar">Cara belajar</a>
        <a href="#materi">Materi</a>
        <a href="#jalur">Jalur belajar</a>
        <a href="#computational-logic">Computational Logic</a>
      </nav>
      <div className="home-header-actions">
        {user && (
          <span className="home-header-user-name" title={user.email}>
            {user.name || user.email}
          </span>
        )}
        {user?.isAdmin && (
          <a className="auth-control" href="/dashboard">
            Dashboard
          </a>
        )}
        <AuthControl showUserName={false} variant="menu" />
      </div>
    </header>
  );
}
