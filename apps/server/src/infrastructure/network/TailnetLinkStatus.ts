export type TailnetLinkStatus = {
  state: 'unavailable' | 'disabled' | 'starting' | 'needs-approval' | 'not-connected' | 'serve-inactive' | 'ready' | 'error';
  url: string | null;
  loginUrl: string | null;
};
