/** Placeholder for a section whose data is still being fetched. */
export function Shimmer({ name, block = false }: { name: string; block?: boolean }) {
  return <span className={block ? 'shimmer block' : 'shimmer'} data-testid={`shimmer-${name}`} aria-busy="true" />;
}
