import type { Agent, AgentContext, AgentResult } from "./types.js";

/**
 * Runs a list of agents in order. Each agent's output becomes the next
 * agent's input, and each agent's returned context is merged into the
 * context passed on to the next one (later keys win).
 */
export class PipelineAgent implements Agent {
  private readonly agents: readonly Agent[];

  constructor(
    public readonly name: string,
    agents: readonly Agent[],
  ) {
    this.agents = [...agents];
  }

  async run(input: string, context: AgentContext = {}): Promise<AgentResult> {
    let output = input;
    let merged: AgentContext = { ...context };

    for (const agent of this.agents) {
      const result = await agent.run(output, merged);
      output = result.output;
      merged = { ...merged, ...result.context };
    }

    return { output, context: merged };
  }
}
