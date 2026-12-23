/**
 * What a paired agent may do; every scope is denied until the owner grants it. `full` is everything the Deck token
 * can do (running commands on the phone, deciding approvals, changing a chat's mode, secrets...): the token is only
 * another way to authenticate, so full access is the same power for a paired node.
 */
export type AgentScope = 'read' | 'files' | 'send' | 'create' | 'full';
