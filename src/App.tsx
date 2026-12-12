import { useEffect } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { Homescreen } from './components/Homescreen';
import { MainDock } from './components/MainDock';
import { RouterProvider } from './lib/RouterProvider';
import { useRouter } from './lib/routerContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResumePage } from './pages/ResumePage';

function AppShell() {
  const { route, navigate } = useRouter();

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) {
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
  }, [route.kind, navigate]);

  const renderRoute = () => {
    switch (route.kind) {
      case 'home':
        return <Homescreen />;
      case 'about':
        return <AboutPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'project-detail':
        return <ProjectCaseStudyPage slug={route.slug} />;
      case 'playground':
        return <PlaygroundPage />;
      case 'resume':
        return <ResumePage />;
      case 'contact':
        return <ContactPage />;
      case 'not-found':
        return <NotFoundPage path={route.path} />;
    }
  };

  return (
    <div className="env-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <AmbientBackground activeDestination={route.activeDestination} />
      <div className="env-viewport" key={route.path}>
        {renderRoute()}
      </div>
      <MainDock
        activeDestination={route.activeDestination}
        variant={route.kind === 'home' ? 'centered' : 'bottom'}
      />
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
