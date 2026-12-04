
import React, { Component } from "react";

class LegacyBadge extends Component {
  render() {
    const { label = "IT Student" } = this.props;

    return (
      <span className="legacy-badge">
        <span className="badge-dot"></span>
        {label}
      </span>
    );
  }
}

export default LegacyBadge;
