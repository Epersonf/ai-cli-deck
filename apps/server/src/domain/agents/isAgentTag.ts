const TAG = /^tag:[A-Za-z0-9][A-Za-z0-9-]{0,62}$/;

/** Whether the text is a well-formed Tailscale tag such as `tag:ai-client`. */
export const isAgentTag = (value: string): boolean => TAG.test(value);
