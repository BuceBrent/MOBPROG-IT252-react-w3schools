import { Component } from 'react';

// Class component with state + lifecycle methods
export default class LegacyBadge extends Component {
  state = { views: 0 };
  componentDidMount() { this.setState({ views: 1 }); }
  componentDidUpdate(prevProps) {
    if (prevProps.label !== this.props.label) console.log('LegacyBadge label changed');
  }
  render() {
    return <span className="badge">{this.props.label} · seen {this.state.views}x</span>;
  }
}
