import type { AgentToolsService } from '../../application/AgentToolsService.js';
import { notFound } from '../../domain/errors.js';
import type { Container } from '../container.js';

export interface AgentDeps extends Pick<
  Container,
  | 'sessions'
  | 'providers'
  | 'phone'
  | 'tasks'
  | 'approvals'
  | 'browser'
  | 'secretBroker'
  | 'secretEnv'
  | 'machine'
  | 'memoryAccess'
  | 'mcpServers'
  | 'luaPlugins'
  | 'storage'
  | 'routines'
> {
  agentTools?: Container['agentTools'];
  /** Model discovery for `listModels`; without them it reports no models. */
  catalog?: Container['catalog'];
  models?: Container['models'];
}

/** Session-scoped skill access for every CLI through the shared `clideck` command. */
export function agentSkillTools(
  service: AgentToolsService | undefined,
  verifySession: () => unknown,
) {
  return {
    skills: () => (verifySession(), service?.skills() ?? []),
    readSkill: (name: string) => (
      verifySession(),
      service ? service.readSkill(name) : Promise.reject(notFound(`Skill ${name} is not enabled`))
    ),
  };
}
