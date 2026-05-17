import { TopologyValidationIssue } from "./TopologyValidationIssue.js";

export interface TopologyValidationResult {
  ok: boolean;
  issues: TopologyValidationIssue[];
}
