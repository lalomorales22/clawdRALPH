/**
 * Configuration type definitions
 */

import { z } from 'zod';

/**
 * Gateway configuration schema
 */
export const GatewayConfigSchema = z.object({
  port: z.number().int().min(1).max(65535).default(18789),
  bind: z.string().default('127.0.0.1'),
  enableAuth: z.boolean().default(true),
  authToken: z.string().optional(),
});

export type GatewayConfig = z.infer<typeof GatewayConfigSchema>;

/**
 * Model provider configuration
 */
export const ModelConfigSchema = z.object({
  primary: z.string().default('anthropic/claude-sonnet-4'),
  fallback: z.array(z.string()).default([]),
  reasoning: z.enum(['off', 'minimal', 'low', 'medium', 'high', 'xhigh']).default('medium'),
  maxTokens: z.number().int().positive().default(8192),
  temperature: z.number().min(0).max(2).default(0.7),
});

export type ModelConfig = z.infer<typeof ModelConfigSchema>;

/**
 * Channel configuration (base)
 */
export const BaseChannelConfigSchema = z.object({
  enabled: z.boolean().default(false),
  allowlist: z.array(z.string()).default([]),
  blocklist: z.array(z.string()).default([]),
});

/**
 * Telegram channel configuration
 */
export const TelegramConfigSchema = BaseChannelConfigSchema.extend({
  token: z.string().optional(),
  webhookUrl: z.string().url().optional(),
});

export type TelegramConfig = z.infer<typeof TelegramConfigSchema>;

/**
 * Slack channel configuration
 */
export const SlackConfigSchema = BaseChannelConfigSchema.extend({
  botToken: z.string().optional(),
  appToken: z.string().optional(),
  signingSecret: z.string().optional(),
});

export type SlackConfig = z.infer<typeof SlackConfigSchema>;

/**
 * Discord channel configuration
 */
export const DiscordConfigSchema = BaseChannelConfigSchema.extend({
  token: z.string().optional(),
  applicationId: z.string().optional(),
});

export type DiscordConfig = z.infer<typeof DiscordConfigSchema>;

/**
 * WhatsApp channel configuration
 */
export const WhatsAppConfigSchema = BaseChannelConfigSchema.extend({
  sessionPath: z.string().optional(),
});

export type WhatsAppConfig = z.infer<typeof WhatsAppConfigSchema>;

/**
 * All channels configuration
 */
export const ChannelsConfigSchema = z.object({
  telegram: TelegramConfigSchema.default({}),
  slack: SlackConfigSchema.default({}),
  discord: DiscordConfigSchema.default({}),
  whatsapp: WhatsAppConfigSchema.default({}),
});

export type ChannelsConfig = z.infer<typeof ChannelsConfigSchema>;

/**
 * Ralph loop configuration
 */
export const RalphConfigSchema = z.object({
  maxIterations: z.number().int().positive().default(10),
  qualityGates: z.object({
    tests: z.boolean().default(true),
    typecheck: z.boolean().default(true),
    lint: z.boolean().default(false),
    browserVerify: z.boolean().default(false),
  }).default({}),
  autoArchive: z.boolean().default(true),
  autoPR: z.boolean().default(false),
  progressFile: z.string().default('progress.txt'),
  prdFile: z.string().default('prd.json'),
});

export type RalphConfig = z.infer<typeof RalphConfigSchema>;

/**
 * Workspace configuration
 */
export const WorkspaceConfigSchema = z.object({
  default: z.string().default('~/projects'),
  allowed: z.array(z.string()).default(['~/projects', '~/work']),
  sandbox: z.boolean().default(false),
});

export type WorkspaceConfig = z.infer<typeof WorkspaceConfigSchema>;

/**
 * Logging configuration
 */
export const LoggingConfigSchema = z.object({
  level: z.enum(['debug', 'info', 'warn', 'error', 'fatal']).default('info'),
  file: z.string().optional(),
  maxSize: z.number().int().positive().default(10 * 1024 * 1024), // 10MB
  maxFiles: z.number().int().positive().default(5),
  json: z.boolean().default(false),
});

export type LoggingConfig = z.infer<typeof LoggingConfigSchema>;

/**
 * Complete application configuration
 */
export const AppConfigSchema = z.object({
  gateway: GatewayConfigSchema.default({}),
  models: ModelConfigSchema.default({}),
  channels: ChannelsConfigSchema.default({}),
  ralph: RalphConfigSchema.default({}),
  workspace: WorkspaceConfigSchema.default({}),
  logging: LoggingConfigSchema.default({}),
});

export type AppConfig = z.infer<typeof AppConfigSchema>;

/**
 * Configuration file metadata
 */
export interface ConfigMetadata {
  path: string;
  lastLoaded: Date;
  isDefault: boolean;
}
