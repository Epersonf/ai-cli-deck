import { AGENT_PATH, ChatMessageOriginSchema } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { RunTaskBodySchema, WatchBatteryBodySchema } from '@deck/shared';
import { z } from 'zod';
import { createAgentTools } from '../../agent/agentTools.js';
import { PHONE_READINGS } from '../../agent/phoneReadings.js';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const Params = z.object({ sessionId: z.string().min(1) });
const TaskParams = Params.extend({ taskId: z.string().min(1) });
const RequestParams = Params.extend({ requestId: z.string().min(1) });
const SkillParams = Params.extend({ name: z.string().min(1).max(40) });
const TitleBody = z.object({ title: z.string().max(200) });
const MetaQuery = z.object({ key: z.string().min(1).optional() });
const MetaBody = z.object({ key: z.string().min(1), value: z.string() });
const NotifyBody = z.object({
  text: z.string().min(1).max(400),
  title: z.string().max(80).optional(),
});
const WifiConnectBody = z.object({
  ssid: z.string().min(1).max(64),
  password: z.string().max(100).optional(),
});
const WifiEnableBody = z.object({ on: z.boolean() });
const PhoneCallBody = z.object({
  path: z.string().min(2).max(500),
  args: z.record(z.string(), z.unknown()).optional(),
});
const FolderBody = z.object({
  path: z.string().min(1).max(1024),
  reason: z.string().max(500).default(''),
});
const ReasonBody = z.object({ reason: z.string().min(1).max(500) });
const ChatMessageBody = z.object({
  text: z.string().min(1).max(20_000),
  origin: ChatMessageOriginSchema,
});

/** HTTP face of the agent tools, used by the `clideck` command. Loopback only. */
export function agentRoutes(app: FastifyInstance, c: Container): void {
  const tools = (params: unknown) => createAgentTools(c, parseWith(Params, params).sessionId);
  const base = `${AGENT_PATH}/:sessionId`;

  app.get(`${base}/whoami`, (request) => tools(request.params).whoami());
  app.post(`${base}/port`, async (request) => ({ port: await tools(request.params).serverPort() }));
  app.get(`${base}/sessions`, (request) => tools(request.params).listSessions());
  app.post(`${base}/message`, async (request) => {
    const { text, origin } = parseWith(ChatMessageBody, request.body);
    await c.sessions.sendFromAgent(parseWith(Params, request.params).sessionId, text, origin);
    return { sent: true };
  });
  app.get(`${base}/title`, (request) => tools(request.params).title());
  app.post(`${base}/title`, (request) =>
    tools(request.params).title(parseWith(TitleBody, request.body).title),
  );
  app.get(`${base}/meta`, (request) => {
    const { key } = parseWith(MetaQuery, request.query);
    return tools(request.params).meta(key);
  });
  app.put(`${base}/meta`, (request) => {
    const { key, value } = parseWith(MetaBody, request.body);
    return tools(request.params).meta(key, value);
  });
  app.post(`${base}/browser/screenshot`, async (request) => {
    const { image } = await tools(request.params).browserScreenshot();
    return { image: image.toString('base64'), mediaType: 'image/jpeg' };
  });
  app.get(`${base}/phone/battery`, (request) => tools(request.params).phoneBattery());
  app.get(`${base}/phone/device`, (request) => tools(request.params).phoneDevice());
  for (const kind of PHONE_READINGS)
    app.get(`${base}/phone/${kind}`, (request) => tools(request.params).phoneRead(kind));
  app.get(`${base}/phone/capabilities`, (request) => tools(request.params).phoneCapabilities());
  app.post(`${base}/phone/install-apk`, (request) =>
    tools(request.params).phoneInstallApk(parseWith(z.object({ path: z.string().min(1).max(500) }), request.body).path),
  );
  app.post(`${base}/phone/call`, (request) => {
    const { path, args } = parseWith(PhoneCallBody, request.body);
    return tools(request.params).phoneCall(path, args);
  });
  app.get(`${base}/phone/wifi`, (request) => tools(request.params).phoneWifi());
  app.get(`${base}/phone/wifi/scan`, (request) => tools(request.params).phoneWifiScan());
  app.post(`${base}/phone/wifi/connect`, (request) => {
    const { ssid, password } = parseWith(WifiConnectBody, request.body);
    return tools(request.params).phoneWifiConnect(ssid, password);
  });
  app.post(`${base}/phone/wifi/enable`, (request) =>
    tools(request.params).phoneWifiEnable(parseWith(WifiEnableBody, request.body).on),
  );
  app.post(`${base}/phone/notify`, (request) => {
    const { text, title } = parseWith(NotifyBody, request.body);
    return tools(request.params).phoneNotify(text, title);
  });
  app.get(`${base}/mcp`, (request) => tools(request.params).mcpList());
  app.post(`${base}/mcp/reload`, (request) => tools(request.params).mcpReload());
  app.get(`${base}/skills`, (request) => tools(request.params).skills());
  app.get(`${base}/skills/:name`, (request) => {
    const { name } = parseWith(SkillParams, request.params);
    return tools(request.params)
      .readSkill(name)
      .then((content) => ({ name, content }));
  });
  app.get(`${base}/tasks`, (request) => tools(request.params).taskList());
  app.post(`${base}/tasks`, (request) => {
    const { command, name } = parseWith(RunTaskBodySchema, request.body);
    return tools(request.params).taskRun(command, name);
  });
  app.post(`${base}/tasks/battery`, (request) => {
    const { name, ...rule } = parseWith(WatchBatteryBodySchema, request.body);
    return tools(request.params).taskWatchBattery(rule, name);
  });
  app.delete(`${base}/tasks/:taskId`, (request) =>
    tools(request.params).taskStop(parseWith(TaskParams, request.params).taskId),
  );
  app.get(`${base}/tasks/:taskId/log`, (request) =>
    tools(request.params).taskLog(parseWith(TaskParams, request.params).taskId),
  );
  app.post(`${base}/worktree`, (request) =>
    tools(request.params).proposeWorktree(parseWith(ReasonBody, request.body).reason),
  );
  app.post(`${base}/folder`, (request) => {
    const body = parseWith(FolderBody, request.body);
    return tools(request.params).proposeFolder(body.path, body.reason);
  });
  app.get(`${base}/requests/:requestId`, (request) => {
    const { requestId } = parseWith(RequestParams, request.params);
    return tools(request.params).requestStatus(requestId);
  });
}
