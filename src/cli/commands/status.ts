/**
 * Status command - show overall system status
 */

import { Command } from 'commander';
import chalk from 'chalk';
import { getConfig, getConfigMetadata } from '../../config/loader.js';
import { createLogger } from '../../logging/logger.js';

const log = createLogger('status');

/**
 * Create the status command
 */
export function statusCommand(): Command {
  const cmd = new Command('status');

  cmd
    .description('Show clawdRALPH system status')
    .option('--json', 'Output as JSON')
    .action((options: { json: boolean }) => {
      try {
        const config = getConfig();
        const metadata = getConfigMetadata();

        const status = {
          version: process.env['npm_package_version'] ?? '0.1.0',
          node: process.version,
          platform: process.platform,
          config: {
            path: metadata?.path ?? 'defaults',
            isDefault: metadata?.isDefault ?? true,
          },
          gateway: {
            running: false, // TODO: Check actual gateway status
            port: config.gateway.port,
            bind: config.gateway.bind,
          },
          loop: {
            active: false, // TODO: Check actual loop status
            iteration: 0,
            maxIterations: config.ralph.maxIterations,
          },
          channels: {
            telegram: config.channels.telegram.enabled,
            slack: config.channels.slack.enabled,
            discord: config.channels.discord.enabled,
            whatsapp: config.channels.whatsapp.enabled,
          },
          model: config.models.primary,
        };

        if (options.json) {
          console.log(JSON.stringify(status, null, 2));
        } else {
          console.log('');
          console.log(chalk.cyan.bold('clawdRALPH Status'));
          console.log('');

          // System info
          console.log(chalk.white.bold('System:'));
          console.log(chalk.gray('  Version:  ') + chalk.white(status.version));
          console.log(chalk.gray('  Node:     ') + chalk.white(status.node));
          console.log(chalk.gray('  Platform: ') + chalk.white(status.platform));
          console.log('');

          // Configuration
          console.log(chalk.white.bold('Configuration:'));
          console.log(
            chalk.gray('  Source: ') +
              chalk.white(status.config.isDefault ? 'defaults' : status.config.path)
          );
          console.log('');

          // Gateway
          console.log(chalk.white.bold('Gateway:'));
          console.log(
            chalk.gray('  Status: ') +
              (status.gateway.running ? chalk.green('running') : chalk.yellow('stopped'))
          );
          console.log(
            chalk.gray('  Address: ') + chalk.white(`${status.gateway.bind}:${status.gateway.port}`)
          );
          console.log('');

          // Loop
          console.log(chalk.white.bold('Development Loop:'));
          console.log(
            chalk.gray('  Status: ') +
              (status.loop.active ? chalk.green('active') : chalk.gray('inactive'))
          );
          if (status.loop.active) {
            console.log(
              chalk.gray('  Progress: ') +
                chalk.white(`${status.loop.iteration}/${status.loop.maxIterations}`)
            );
          }
          console.log('');

          // Channels
          console.log(chalk.white.bold('Channels:'));
          const channelStatus = (enabled: boolean) =>
            enabled ? chalk.green('enabled') : chalk.gray('disabled');
          console.log(chalk.gray('  Telegram: ') + channelStatus(status.channels.telegram));
          console.log(chalk.gray('  Slack:    ') + channelStatus(status.channels.slack));
          console.log(chalk.gray('  Discord:  ') + channelStatus(status.channels.discord));
          console.log(chalk.gray('  WhatsApp: ') + channelStatus(status.channels.whatsapp));
          console.log('');

          // Model
          console.log(chalk.white.bold('AI Model:'));
          console.log(chalk.gray('  Primary: ') + chalk.white(status.model));
          console.log('');
        }

        log.debug('Status displayed');
      } catch (error) {
        console.error(chalk.red('Failed to get status'));
        log.error('Status command failed', error);
        process.exit(1);
      }
    });

  return cmd;
}
