import { useEffect } from 'react';

// Higher Order Component: logs mount/unmount of any wrapped component
export default function withLogger(WrappedComponent, label) {
  const name = label || WrappedComponent.displayName || WrappedComponent.name || 'Component';
  function WithLogger(props) {
    useEffect(() => {
      console.log(`[withLogger] ${name} mounted`, props);
      return () => console.log(`[withLogger] ${name} unmounted`);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return <WrappedComponent {...props} />;
  }
  WithLogger.displayName = `withLogger(${name})`;
  return WithLogger;
}
