import '../styles/globals.css';

/**
 * Custom App component used by Next.js to initialise pages.  
 *
 * Importing the global stylesheet here ensures styles are applied
 * across every route in the application.  
 *
 * @param {Object} props
 * @param {React.ComponentType} props.Component The active page component
 * @param {Object} props.pageProps Initial props preloaded for your page
 */
export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}