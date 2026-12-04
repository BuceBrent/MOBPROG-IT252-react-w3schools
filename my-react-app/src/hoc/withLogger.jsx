import { useEffect } from "react";

function withLogger(WrappedComponent, componentName = "Component") {
  function WithLogger(props) {
    useEffect(() => {
      console.log(`${componentName} has been rendered.`);
    }, []);

    return <WrappedComponent {...props} />;
  }

  WithLogger.displayName = `withLogger(${componentName})`;

  return WithLogger;
}

export default withLogger;
