/** The facts from details.yaml, each with its text in one language. Stops the build if a fact has no text, or a text no
 *  fact, so that neither language can lack something the other has. */
export function withTexts<Fact extends { id: string }, Text>(
  facts: Fact[],
  texts: Record<string, Text>,
  section: string,
) {
  const unknown = Object.keys(texts).find((id) => !facts.some((fact) => fact.id === id));
  if (unknown) throw new Error(`"${unknown}" has a text under ${section}, but is not in details.yaml`);
  return facts.map((fact) => {
    const text = texts[fact.id];
    if (text === undefined) throw new Error(`"${fact.id}" is in details.yaml, but has no text under ${section}`);
    return { fact, text };
  });
}
