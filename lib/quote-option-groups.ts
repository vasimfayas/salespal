/** Quote options shown under their agent ("Agent A · Option 2"); options without an agent come last ("No agent yet"). */

type OptionLike = { id: number; agent_id: number | null; agent: string | null };
export type OptionGroup<T extends OptionLike> = { agentId: number | null; agent: string | null; options: (T & { number: number })[] };

/**
 * `options` in creation order; groups follow `agentOrder` (agent ids, e.g. top agents first), then agents not in it
 * by name, then "no agent". Options are numbered from 1 within their group.
 */
export function groupOptions<T extends OptionLike>(options: T[], agentOrder: number[]): OptionGroup<T>[] {
  const groups = new Map<number | null, OptionGroup<T>>();
  for (const o of options) {
    const g = groups.get(o.agent_id) ?? { agentId: o.agent_id, agent: o.agent, options: [] };
    g.options.push({ ...o, number: g.options.length + 1 });
    groups.set(o.agent_id, g);
  }
  const rank = (g: OptionGroup<T>) => (g.agentId === null ? Infinity : agentOrder.includes(g.agentId) ? agentOrder.indexOf(g.agentId) : agentOrder.length);
  return [...groups.values()].sort((a, b) => rank(a) - rank(b) || (a.agent ?? "").localeCompare(b.agent ?? ""));
}

/** "Gulf · Option 2", "Option 2 (no agent)"; without a number just the agent, or "Option (no agent)". */
export function optionTitle(o: { agent: string | null; number?: number }) {
  const option = o.number ? `Option ${o.number}` : "Option";
  if (!o.agent) return `${option} (no agent)`;
  return o.number ? `${o.agent} · ${option}` : o.agent;
}
