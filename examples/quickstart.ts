/**
 * Quickstart: register two agents in an AgentRegistry, run both and print
 * the results.
 */
import { AgentRegistry, EchoAgent } from "../index.js";
import type { Agent, AgentContext, AgentResult } from "../index.js";

/** Custom agent defined inline: returns its input in upper case. */
class UppercaseAgent implements Agent {
  readonly name = "uppercase";

  async run(input: string, context: AgentContext = {}): Promise<AgentResult> {
    return { output: input.toUpperCase(), context };
  }
}

async function main(): Promise<void> {
  const registry = new AgentRegistry();
  registry.register(new EchoAgent());
  registry.register(new UppercaseAgent());

  for (const name of registry.list()) {
    const agent = registry.get(name);
    if (!agent) {
      continue;
    }
    const result = await agent.run("hello, agents", { requestedBy: "quickstart" });
    console.log(`${name}: ${result.output}`);
  }
}

main().catch((error: unknown) => {
  console.error(error);
});
