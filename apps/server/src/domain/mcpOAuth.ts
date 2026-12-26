import { z } from 'zod';

const OAuthMetadataSchema = z.object({
  authorizationEndpoint: z.string().url().optional(),
  deviceAuthorizationEndpoint: z.string().url().optional(),
  tokenEndpoint: z.string().url(),
  registrationEndpoint: z.string().url().optional(),
  grantTypesSupported: z.array(z.string()).default([]),
  responseTypesSupported: z.array(z.string()).default([]),
  scopesSupported: z.array(z.string()).default([]),
});

const OAuthClientSchema = z.object({ clientId: z.string().min(1), clientSecret: z.string().optional() });

const OAuthTokensSchema = z.object({
  accessToken: z.string().min(1),
  tokenType: z.string().default('Bearer'),
  refreshToken: z.string().optional(),
  expiresAt: z.number().optional(),
});

const DeviceFlowSchema = z.object({
  kind: z.literal('device'),
  deviceCode: z.string().min(1),
  verificationUrl: z.string().url(),
  userCode: z.string().optional(),
  interval: z.number().positive(),
  pollAt: z.number(),
  expiresAt: z.number(),
});

const CodeFlowSchema = z.object({
  kind: z.literal('code'),
  state: z.string().min(1),
  codeVerifier: z.string().min(1),
  expiresAt: z.number(),
});

export const McpOAuthRecordSchema = z.object({
  profile: z.string().min(1),
  name: z.string().min(1),
  resource: z.string().url(),
  issuer: z.string().url(),
  metadata: OAuthMetadataSchema,
  client: OAuthClientSchema,
  redirectUri: z.string().url(),
  status: z.enum(['pending', 'authenticated', 'required']),
  flow: z.discriminatedUnion('kind', [DeviceFlowSchema, CodeFlowSchema]).optional(),
  tokens: OAuthTokensSchema.optional(),
});

export type McpOAuthRecord = z.infer<typeof McpOAuthRecordSchema>;
