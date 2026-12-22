import Home from "./pages/Home";
import ServiceLandingPage from "./pages/ServiceLandingPage";
import { servicePages } from "./data/servicePages";

function App() {
  const slug = window.location.pathname.split("/").filter(Boolean).pop();
  const servicePage = servicePages.find((page) => page.slug === slug);

  if (servicePage) {
    return <ServiceLandingPage page={servicePage} />;
  }

  return <Home />;
}

export default App;
