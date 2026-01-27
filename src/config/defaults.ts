/**
 * Default configuration values
 */

import type { AppConfig } from '../types/config.js';

/**
 * Deep partial type for nested optional properties
 */
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Get default configuration
 */
export function getDefaultConfig(): AppConfig {
  return {
    gateway: {
      port: 18789,
      bind: '127.0.0.1',
      enableAuth: true,
      authToken: undefined,
    },
    models: {
      primary: 'anthropic/claude-sonnet-4',
      fallback: [],
      reasoning: 'medium',
      maxTokens: 8192,
      temperature: 0.7,
    },
    channels: {
      telegram: {
        enabled: false,
        allowlist: [],
        blocklist: [],
        token: undefined,
        webhookUrl: undefined,
      },
      slack: {
        enabled: false,
        allowlist: [],
        blocklist: [],
        botToken: undefined,
        appToken: undefined,
        signingSecret: undefined,
      },
      discord: {
        enabled: false,
        allowlist: [],
        blocklist: [],
        token: undefined,
        applicationId: undefined,
      },
      whatsapp: {
        enabled: false,
        allowlist: [],
        blocklist: [],
        sessionPath: undefined,
      },
    },
    ralph: {
      maxIterations: 10,
      qualityGates: {
        tests: true,
        typecheck: true,
        lint: false,
        browserVerify: false,
      },
      autoArchive: true,
      autoPR: false,
      progressFile: 'progress.txt',
      prdFile: 'prd.json',
    },
    workspace: {
      default: '~/projects',
      allowed: ['~/projects', '~/work'],
      sandbox: false,
    },
    logging: {
      level: 'info',
      file: undefined,
      maxSize: 10 * 1024 * 1024,
      maxFiles: 5,
      json: false,
    },
  };
}

/**
 * Get minimal example configuration for documentation
 */
export function getExampleConfig(): DeepPartial<AppConfig> {
  return {
    gateway: {
      port: 18789,
      bind: '127.0.0.1',
      enableAuth: true,
    },
    models: {
      primary: 'anthropic/claude-sonnet-4',
      reasoning: 'medium',
    },
    channels: {
      telegram: {
        enabled: true,
        token: '${TELEGRAM_BOT_TOKEN}',
        allowlist: ['@your_username'],
      },
    },
    ralph: {
      maxIterations: 10,
      qualityGates: {
        tests: true,
        typecheck: true,
      },
    },
    workspace: {
      default: '~/projects',
    },
    logging: {
      level: 'info',
    },
  };
}
