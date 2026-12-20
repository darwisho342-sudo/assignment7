import { Outlet } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { NavBar } from './NavBar';

export function Layout() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const activeTheme = theme === 'dark' ? 'dark' : 'light';

  return (
    <div className={'app ' + activeTheme}>
      <header><NavBar theme={activeTheme} setTheme={setTheme} /></header>
      <main><Outlet /></main>
      <footer>© 2026 Online Shop · Web Programming Assignment 7</footer>
    </div>
  );
}

