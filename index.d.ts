export interface McpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  run: (args?: Record<string, unknown>) => Promise<unknown>;
}

export interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

export interface JsonRpcResponse {
  jsonrpc: "2.0";
  id: string | number | null;
  result?: unknown;
  error?: { code: number; message: string; data?: unknown };
}

export declare const TOOLS: McpTool[];
export declare const TOOL_MAP: Map<string, McpTool>;
export declare function handle(request: JsonRpcRequest): Promise<JsonRpcResponse | null>;
