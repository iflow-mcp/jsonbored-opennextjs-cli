/**
 * MCP Prompts Registration
 *
 * Registers all prompts (templates) for common workflows.
 *
 * @packageDocumentation
 */

import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { getSetupPrompt } from './setup-workflow.js';
import { getTroubleshootPrompt } from './troubleshooting.js';
import { getOptimizePrompt } from './optimize-config.js';

/**
 * Register all prompts with the MCP server
 */
export function registerAllPrompts(mcpServer: McpServer): void {
  // Register setup-opennextjs-project prompt
  mcpServer.registerPrompt('setup-opennextjs-project', {
    title: 'Setup OpenNext.js Project',
    description: 'Step-by-step guide for setting up OpenNext.js Cloudflare project'
  }, async () => {
    return await getSetupPrompt();
  });

  // Register troubleshoot-deployment prompt
  mcpServer.registerPrompt('troubleshoot-deployment', {
    title: 'Troubleshoot Deployment',
    description: 'Common deployment issues and solutions for OpenNext.js Cloudflare'
  }, async () => {
    return await getTroubleshootPrompt();
  });

  // Register optimize-cloudflare-config prompt
  mcpServer.registerPrompt('optimize-cloudflare-config', {
    title: 'Optimize Cloudflare Config',
    description: 'Best practices for optimizing Cloudflare Workers configuration'
  }, async () => {
    return await getOptimizePrompt();
  });
}