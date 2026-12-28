export function formatTechnicalText(text: string) {
  const [before, after] = text.split("MutationObserver");
  return after === undefined ? text : (
    <>{before}<code>MutationObserver</code>{after}</>
  );
}
