import { useEffect } from 'react';

export default function withLogger(WrappedComponent, label) {
  const name = label || WrappedComponent.displayName || WrappedComponent.name || 'Component';
  function WithLogger(props) {
    useEffect(() => {
      console.log(`[withLogger] ${name} mounted`, props);
      return () => console.log(`[withLogger] ${name} unmounted`);

    }, []);
    return <WrappedComponent {...props} />;
  }
  WithLogger.displayName = `withLogger(${name})`;
  return WithLogger;
}
