/**
 * MCP Tools Registration
 *
 * Registers all tools (functions) that AI can call.
 *
 * @packageDocumentation
 */

import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { handleGetProjectStatus } from './project-status.js';
import { handleValidateConfig } from './validate-config.js';
import { handleDeploy } from './deploy.js';
import { handlePreview } from './preview.js';
import { handleUpdateConfig } from './update-config.js';
import { handleHealthCheck } from './health-check.js';
import { handleListEnvironments } from './list-environments.js';

/**
 * Register all tools with the MCP server
 */
export function registerAllTools(mcpServer: McpServer): void {
  // Register get_project_status tool
  mcpServer.registerTool('get_project_status', {
    description: 'Get current OpenNext.js project status including Next.js version, configuration, dependencies, and deployment info'
  }, async (_args: unknown) => {
    return handleGetProjectStatus(_args);
  });

  // Register validate_configuration tool
  mcpServer.registerTool('validate_configuration', {
    description: 'Validate OpenNext.js Cloudflare configuration and check for issues. Returns validation results with errors, warnings, and fix suggestions.'
  }, async (_args: unknown) => {
    return handleValidateConfig(_args);
  });

  // Register deploy_to_cloudflare tool
  mcpServer.registerTool('deploy_to_cloudflare', {
    description: 'Deploy OpenNext.js project to Cloudflare Workers. Returns deployment status and URL.'
  }, async (args: unknown) => {
    const params = args as { environment?: string; dryRun?: boolean };
    return handleDeploy(params);
  });

  // Register start_preview_server tool
  mcpServer.registerTool('start_preview_server', {
    description: 'Start local preview server using wrangler dev. Returns preview URL.'
  }, async (args: unknown) => {
    const params = args as { port?: number };
    return handlePreview(params);
  });

  // Register update_configuration tool
  mcpServer.registerTool('update_configuration', {
    description: 'Update OpenNext.js Cloudflare configuration. All parameters are optional.'
  }, async (args: unknown) => {
    const params = args as { workerName?: string; cachingStrategy?: string };
    return handleUpdateConfig(params);
  });

  // Register check_health tool
  mcpServer.registerTool('check_health', {
    description: 'Run health checks on OpenNext.js project. Returns health status, issues, and auto-fix suggestions.'
  }, async (_args: unknown) => {
    return handleHealthCheck(_args);
  });

  // Register list_environments tool
  mcpServer.registerTool('list_environments', {
    description: 'List available Cloudflare Workers environments from wrangler.toml'
  }, async (_args: unknown) => {
    return handleListEnvironments(_args);
  });
}