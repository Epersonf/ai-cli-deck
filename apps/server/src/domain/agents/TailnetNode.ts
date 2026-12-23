/** A device of the tailnet as Tailscale itself identifies it: the stable id is the identity, the rest is display. */
export interface TailnetNode {
  id: string;
  name: string;
  ip: string;
}
