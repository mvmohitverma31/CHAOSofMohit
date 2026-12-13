import { useEffect, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { Homescreen } from './components/Homescreen';
import { MainDock } from './components/MainDock';
import { RouterProvider } from './lib/RouterProvider';
import { useRouter } from './lib/routerContext';
import { useLiveClock } from './lib/time';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResumePage } from './pages/ResumePage';

function AppShell() {
  const { route, navigate } = useRouter();
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const time = useLiveClock();

  useEffect(() => {
    document.documentElement.dataset['theme'] = time.isNight ? 'night' : 'day';
  }, [time.isNight]);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (event.key !== 'Escape' || event.defaultPrevented) {
        return;
      }

      if (paletteOpen) {
        event.preventDefault();
        setPaletteOpen(false);
        return;
      }

      if (route.kind === 'project-detail') {
        event.preventDefault();
        navigate('/projects');
        return;
      }

      if (route.kind !== 'home') {
        event.preventDefault();
        navigate('/');
        return;
      }

      const activeDockLink = document.querySelector<HTMLAnchorElement>('.dock-item--active');
      if (activeDockLink && document.activeElement !== activeDockLink) {
        activeDockLink.focus();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [paletteOpen, route.kind, navigate]);

  const renderRoute = () => {
    switch (route.kind) {
      case 'home':
        return <Homescreen time={time} onOpenPalette={() => setPaletteOpen(true)} />;
      case 'about':
        return <AboutPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'project-detail':
        return <ProjectCaseStudyPage slug={route.slug} />;
      case 'playground':
        return <PlaygroundPage time={time} />;
      case 'resume':
        return <ResumePage />;
      case 'contact':
        return <ContactPage />;
      case 'not-found':
        return <NotFoundPage path={route.path} />;
    }
  };

  const isSingleViewportRoute =
    route.kind === 'home' || route.kind === 'about' || route.kind === 'projects';

  return (
    <div className="env-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <AmbientBackground activeDestination={route.activeDestination} />
      <div
        className={`env-viewport${isSingleViewportRoute ? ' env-viewport--single' : ''}`}
        key={route.path}
      >
        {renderRoute()}
        {route.kind !== 'contact' ? <ContactFooter /> : null}
      </div>
      <MainDock
        activeDestination={route.activeDestination}
        variant={route.kind === 'home' ? 'centered' : 'bottom'}
      />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
