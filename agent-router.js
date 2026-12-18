const agents = [
  {
    id: "playbook",
    name: "Playbook Agent",
    terms: ["business requirements", "business requirement", "implementation playbook", "playbook", "brd", "requirements"]
  },
  {
    id: "dax",
    name: "DAX Conversion Agent",
    terms: ["calculated field", "tableau", "dax", "convert", "conversion", "formula", "logic"]
  },
  {
    id: "validator",
    name: "Validation Agent",
    terms: ["source and destination", "report differences", "compare", "comparison", "validate", "validation", "source", "destination"]
  },
  {
    id: "metadata",
    name: "Metadata Agent",
    terms: ["metadata", "extract", "pbix", "pbit", "excel"]
  },
  {
    id: "compatibility",
    name: "Compatibility Agent",
    terms: ["target semantic model", "semantic model", "works with", "compatibility", "compatible", "target model", "missing field"]
  }
];

const confidenceThreshold = 2.8;
const confidenceMargin = 1.2;

export function rankAgents(request) {
  const normalizedRequest = request.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  const matches = agents
    .map((agent) => {
      const score = agent.terms.reduce((total, term) => {
        if (!normalizedRequest.includes(term)) return total;
        return total + (term.includes(" ") ? 2 : 1);
      }, 0);
      return { id: agent.id, name: agent.name, score };
    })
    .sort((left, right) => right.score - left.score);

  return {
    matches,
    confident: matches[0].score >= confidenceThreshold && matches[0].score - matches[1].score >= confidenceMargin
  };
}
