import './App.css';
import {
  BrowserRouter as Router,
  Route,
  Link,
  Routes,
  Navigate,
  NavLink
} from "react-router-dom";
import {
  Fragment,
  useEffect,
  useRef
} from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import Projects from "./pages/projects"
import { faTriangleExclamation, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import TextTransformer from './pages/TextTransformer';
import Blog from './pages/blog';
import Blogs from './pages/blogs';

function Intro() {
  return (
    <div className='page' id="intro">
      <div>Hi, I'm Chau Le. <br/>
      <code>&lt;Software Developer/&gt;</code><br/>
      <p>I'm a builder at heart who enjoys every stage of the creative process.</p>
      </div>
    </div>
  )
}

function App() {
  const headerRef = useRef(null);

  useEffect(() => {
    const closeMenuOnOutsideClick = (e) => {
      const checkbox = document.getElementById('checkbox_toggle');
      if (checkbox?.checked && !headerRef.current?.contains(e.target)) {
        checkbox.checked = false;
      }
    };
    document.addEventListener('click', closeMenuOnOutsideClick);
    return () => document.removeEventListener('click', closeMenuOnOutsideClick);
  }, []);

  return (
    <Router basename='/'>
      <Fragment>
        <header className="app-header" ref={headerRef}>
          <div className="header-title">
            Chau Le
          </div>

          <div className="flex-spacing"></div>
          <input type="checkbox" id="checkbox_toggle" />
          <label htmlFor="checkbox_toggle" className="hamburger">
            <FontAwesomeIcon icon={faBars} className="icon-open" />
            <FontAwesomeIcon icon={faXmark} className="icon-close" />
          </label>
          <div id="menu" className='menu'>
            <NavLink to="/" className={({ isActive }) => `sidebar-item${isActive ? ' active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/projects" className={({ isActive }) => `sidebar-item${isActive ? ' active' : ''}`}>
              Projects
            </NavLink>
            <NavLink to="/blogs" className={({ isActive }) => `sidebar-item${isActive ? ' active' : ''}`}>
              Blogs
            </NavLink>
          </div>
          <div id="contacts" className="sidebar-item contact">
            <div className='icon'>
              <a href="https://github.com/ChauLe19">
                <FontAwesomeIcon icon={faGithub} size="xl" />
              </a>
            </div>
            <div className='icon'>
              <a href="https://www.linkedin.com/in/chau-le-80b713192/">
                <FontAwesomeIcon icon={faLinkedin} size="xl" />
              </a>
            </div>
          </div>
        </header>
        <div className="content-wrapper">
          <Routes>
            <Route exact path="/" element={<Intro />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/TextTransformer" element={<TextTransformer />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<Blog />} />
            <Route path='/404' element={<div className='page' id='intro'><FontAwesomeIcon icon={faTriangleExclamation} size="5x"/>Oops, page not found!</div>} />
            <Route path='*' element={<Navigate replace to='/404' />} />
          </Routes>
          <footer className="deploy-time" data-build-time={__BUILD_TIME__}>
            Last updated: {new Date(__BUILD_TIME__).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
          </footer>
        </div>
      </Fragment>
    </Router>
  );
}

export default App;
