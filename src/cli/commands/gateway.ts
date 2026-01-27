/**
 * Gateway command - starts the WebSocket gateway server
 */

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { getConfig } from '../../config/loader.js';
import { createLogger } from '../../logging/logger.js';
import { setupShutdownHandlers } from '../shutdown.js';

const log = createLogger('gateway');

/**
 * Create the gateway command
 */
export function gatewayCommand(): Command {
  const cmd = new Command('gateway');

  cmd
    .description('Start the clawdRALPH gateway server')
    .option('-p, --port <number>', 'Port to listen on')
    .option('-b, --bind <address>', 'Address to bind to')
    .option('--no-auth', 'Disable authentication')
    .action(async (options: { port?: string; bind?: string; auth: boolean }) => {
      const config = getConfig();

      const port = options.port ? parseInt(options.port, 10) : config.gateway.port;
      const bind = options.bind ?? config.gateway.bind;
      const enableAuth = options.auth && config.gateway.enableAuth;

      const spinner = ora('Starting gateway server...').start();

      try {
        // Setup shutdown handlers
        setupShutdownHandlers(async () => {
          spinner.info('Shutting down gateway...');
          // Gateway shutdown logic will go here
        });

        // TODO: Implement actual gateway server (Phase 2)
        // For now, simulate startup
        await new Promise((resolve) => setTimeout(resolve, 500));

        spinner.succeed(chalk.green(`Gateway server started on ${bind}:${port}`));

        log.info('Gateway started', { port, bind, auth: enableAuth });

        console.log('');
        console.log(chalk.cyan('Gateway is running. Press Ctrl+C to stop.'));
        console.log('');
        console.log(chalk.gray('  WebSocket: ') + chalk.white(`ws://${bind}:${port}`));
        console.log(chalk.gray('  Auth:      ') + chalk.white(enableAuth ? 'enabled' : 'disabled'));
        console.log('');

        // Keep process running
        await new Promise(() => {
          // This promise never resolves - process runs until interrupted
        });
      } catch (error) {
        spinner.fail(chalk.red('Failed to start gateway'));
        log.error('Gateway startup failed', error);
        process.exit(1);
      }
    });

  return cmd;
}
