// Step 1: Import React — needed for JSX in TypeScript files
import React from 'react'

// Step 2: Define an interface for the component props
// This tells TypeScript exactly what props Greeting expects
// Without this, TypeScript will throw an error on { name }

interface GreetingProps {
  name: string // name must be a string, nothing else
}

// Step 3: Define the component as a React functional component
// React.FC<GreetingProps> tells TypeScript this is a
// functional component that accepts GreetingProps as props

const Greeting: React.FC<GreetingProps> = ({ name }) => {

  // Step 4: Return the JSX — no changes needed here
  return <div>Hello, {name}!</div>
}

// Step 5: Export the component so other files can import it
export default Greeting