import React, { Component } from 'react'

interface CounterState {
  count: number
}

// Use object instead of {} to satisfy the lint rule
class Counter extends Component<object, CounterState> {

  state: CounterState = {
    count: 0
  }

  increment = (): void => {
    this.setState({ count: this.state.count + 1 })
  }

  render(): React.ReactNode {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    )
  }
}

export default Counter