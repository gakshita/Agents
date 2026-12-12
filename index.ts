import { AgentRegistry, EchoAgent, PipelineAgent } from "./src/index.js";

async function main(): Promise<void> {
  const registry = new AgentRegistry();

  const echo = new EchoAgent();
  registry.register(echo);
  registry.register(new PipelineAgent("pipeline", [echo, echo]));

  const pipeline = registry.get("pipeline");
  if (!pipeline) {
    throw new Error('Agent "pipeline" is not registered.');
  }

  const result = await pipeline.run("Hello, agents!", { user: "example" });
  console.log(`Registered agents: ${registry.list().join(", ")}`);
  console.log(`Output: ${result.output}`);
  console.log(`Context: ${JSON.stringify(result.context)}`);
}

main().catch(console.error);
