import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav>
      <Link to="/">
        <span className="logo">InBeta<span>_</span></span>
      </Link>
      
      <div className="nav-links">
        <a href="https://github.com/king525dev" target="_blank" aria-label="GitHub">
          <i className="fa-brands fa-github"></i>
        </a>
        <a href="https://www.linkedin.com/in/isaac-ajibade-794a1b284/" target="_blank" aria-label="LinkedIn">
          <i className="fa-brands fa-linkedin"></i>
        </a>
        <a href="mailto:oreajibade06@gmail.com" aria-label="Email">
          <i className="fa-solid fa-envelope"></i>
        </a>
      </div>
    </nav>
  );
};

export default NavBar;
