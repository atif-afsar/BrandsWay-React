import React, { useEffect, useState } from "react";

/**
 * Code-split pages without React.lazy/Suspense.
 *
 * Prerendered HTML is a browser snapshot, so it has none of the markers React needs
 * to hydrate a <Suspense> boundary; any boundary in the tree makes hydration fail and
 * React re-renders the whole page. Instead, each page's chunk loads before hydration
 * (see routes/preload.js + main.jsx), so the first render matches the HTML exactly.
 * When navigating inside the app, a page that isn't loaded yet shows a blank placeholder briefly.
 */
const RouteFallback = () => <div className="min-h-screen" aria-hidden />;

function definePage(loader) {
  let Component = null;
  let promise = null;
  const load = () =>
    (promise ??= loader().then((m) => {
      Component = m.default;
      return Component;
    }));

  function Page(props) {
    const [Loaded, setLoaded] = useState(() => Component);
    useEffect(() => {
      if (!Loaded) load().then((C) => setLoaded(() => C));
    }, [Loaded]);
    return Loaded ? <Loaded {...props} /> : <RouteFallback />;
  }
  Page.preload = load;
  return Page;
}

export const Home = definePage(() => import("../Pages/Home"));
export const About = definePage(() => import("../Pages/About"));
export const Portfolio = definePage(() => import("../Pages/Portfolio"));
export const Insights = definePage(() => import("../Pages/Insights"));
export const BlogDetail = definePage(() => import("../Pages/BlogDetail"));
export const Contact = definePage(() => import("../Pages/Contact"));
export const Pricing = definePage(() => import("../Pages/Pricing"));
export const SeoServiceLanding = definePage(() => import("../Pages/SeoServiceLanding"));
export const Services = definePage(() => import("../Pages/Services"));
export const ServicePage = definePage(() => import("../Pages/ServicePage"));
export const NotFound = definePage(() => import("../Pages/NotFound"));
