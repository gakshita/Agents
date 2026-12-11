import type { Agent, AgentContext, AgentResult } from "./types.js";

/** Provenance a PipelineAgent records under the `pipeline` context key. */
export interface PipelineProvenance {
  name: string;
  stages: string[];
}

/** Thrown when a stage of a PipelineAgent fails; `cause` holds the original error. */
export class PipelineStageError extends Error {
  constructor(
    public readonly pipelineName: string,
    public readonly stageIndex: number,
    public readonly stageName: string,
    cause: unknown,
  ) {
    super(
      `Pipeline "${pipelineName}" failed at stage index ${stageIndex} ("${stageName}").`,
      { cause },
    );
    this.name = "PipelineStageError";
  }
}

/**
 * Agent that runs a list of agents in sequence, feeding each stage's output
 * and context into the next and returning the last stage's result.
 */
export class PipelineAgent implements Agent {
  private readonly stages: readonly Agent[];

  constructor(public readonly name: string, stages: readonly Agent[]) {
    if (stages.length === 0) {
      throw new Error(`Pipeline "${name}" needs at least one stage.`);
    }
    this.stages = [...stages];
  }

  async run(input: string, context: AgentContext = {}): Promise<AgentResult> {
    let output = input;
    let ctx = context;

    for (const [index, stage] of this.stages.entries()) {
      let result: AgentResult;
      try {
        result = await stage.run(output, { ...ctx });
      } catch (error) {
        throw new PipelineStageError(this.name, index, stage.name, error);
      }
      output = result.output;
      ctx = result.context;
    }

    const finalContext: AgentContext = { ...ctx };
    if (!("pipeline" in finalContext)) {
      const provenance: PipelineProvenance = {
        name: this.name,
        stages: this.stages.map((stage) => stage.name),
      };
      finalContext.pipeline = provenance;
    }
    return { output, context: finalContext };
  }
}
