import {
  FirstAnimation,
  AnimatedButton,
  ActionsContainer,
  ExitAnimation,
  Form,
} from "./components";

function App() {
  return (
    <main className="p-10">
      <h1 className="text-center text-4xl font-bold mb-20">
        Motion Playground
      </h1>
      <div className="flex flex-wrap justify-evenly gap-10 items-center">
        <FirstAnimation />
        <AnimatedButton>meu butao</AnimatedButton>
        <ActionsContainer />
        <ExitAnimation />
        <Form />
      </div>
    </main>
  );
}

export default App;
