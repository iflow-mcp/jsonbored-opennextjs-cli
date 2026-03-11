/**
 * MCP Resources Registration
 *
 * Registers all resources (data) that AI can read.
 *
 * @packageDocumentation
 */

import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { readWranglerConfig } from './wrangler-config.js';
import { readOpenNextConfigResource } from './opennext-config.js';
import { readPackageJsonResource } from './package-json.js';
import { readProjectStructure } from './project-structure.js';

/**
 * Register all resources with the MCP server
 */
export function registerAllResources(mcpServer: McpServer): void {
  // Register wrangler.toml resource
  mcpServer.registerResource('wrangler-config', 'opennextjs://config/wrangler.toml', {
    title: 'Wrangler Configuration',
    description: 'Cloudflare Workers configuration file (wrangler.toml)',
    mimeType: 'text/toml'
  }, async () => {
    return readWranglerConfig('opennextjs://config/wrangler.toml');
  });

  // Register open-next.config.ts resource
  mcpServer.registerResource('opennext-config', 'opennextjs://config/open-next.config.ts', {
    title: 'OpenNext Configuration',
    description: 'OpenNext.js Cloudflare configuration file',
    mimeType: 'text/typescript'
  }, async () => {
    return readOpenNextConfigResource('opennextjs://config/open-next.config.ts');
  });

  // Register package.json resource
  mcpServer.registerResource('package-json', 'opennextjs://config/package.json', {
    title: 'Package Configuration',
    description: 'Project package.json file with dependencies and scripts',
    mimeType: 'application/json'
  }, async () => {
    return readPackageJsonResource('opennextjs://config/package.json');
  });

  // Register project structure resource
  mcpServer.registerResource('project-structure', 'opennextjs://project/structure', {
    title: 'Project Structure',
    description: 'Project file tree and key directories',
    mimeType: 'application/json'
  }, async () => {
    return readProjectStructure('opennextjs://project/structure');
  });
}