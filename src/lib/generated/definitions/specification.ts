/*
 * Copyright 2021-Present The Open Workflow Specification Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/*****************************************************************************************
 *
 * /!\ This file is computer generated. Any manual modification can and will be lost. /!\
 *
 *****************************************************************************************/

/**
 * Represents the definition of a schema.
 */
export type Schema = SchemaInline | SchemaExternal;
/**
 * Represents an endpoint.
 */
export type Endpoint = RuntimeExpression | UriTemplate | EndpointConfiguration;
/**
 * A runtime expression.
 */
export type RuntimeExpression = string;
export type UriTemplate = string;
/**
 * The endpoint URI.
 */
export type EndpointUri = UriTemplate | RuntimeExpression;
/**
 * Represents a referenceable authentication policy.
 */
export type ReferenceableAuthenticationPolicy = AuthenticationPolicyReference | AuthenticationPolicy;
/**
 * Defines an authentication policy.
 */
export type AuthenticationPolicy =
  | BasicAuthenticationPolicy
  | BearerAuthenticationPolicy
  | DigestAuthenticationPolicy
  | OAuth2AuthenticationPolicy
  | OpenIdConnectAuthenticationPolicy;
/**
 * The configuration of the basic authentication policy.
 */
export type BasicAuthenticationPolicyConfiguration = BasicAuthenticationProperties | SecretBasedAuthenticationPolicy;
/**
 * The configuration of the bearer authentication policy.
 */
export type BearerAuthenticationPolicyConfiguration = BearerAuthenticationProperties | SecretBasedAuthenticationPolicy;
/**
 * The configuration of the digest authentication policy.
 */
export type DigestAuthenticationPolicyConfiguration = DigestAuthenticationProperties | SecretBasedAuthenticationPolicy;
/**
 * The configuration of the OAuth2 authentication policy.
 */
export type OAuth2AuthenticationPolicyConfiguration =
  | OAuth2ConnectAuthenticationProperties
  | SecretBasedAuthenticationPolicy;
/**
 * The inline configuration of the OAuth2 authentication policy.
 */
export type OAuth2ConnectAuthenticationProperties = OAuth2AuthenticationData & {
  endpoints?: OAuth2AuthenticationPropertiesEndpoints;
  [k: string]: unknown;
};
/**
 * A list that contains that contains valid issuers that will be used to check against the issuer of generated tokens.
 */
export type OAuth2Issuers = string[];
/**
 * The scopes, if any, to request the token for.
 */
export type OAuth2AuthenticationDataScopes = string[];
/**
 * The audiences, if any, to request the token for.
 */
export type OAuth2AuthenticationDataAudiences = string[];
/**
 * The configuration of the OpenIdConnect authentication policy.
 */
export type OpenIdConnectAuthenticationPolicyConfiguration =
  | OpenIdConnectAuthenticationProperties
  | SecretBasedAuthenticationPolicy;
/**
 * A runtime expression, if any, used to mutate and/or filter the input of the workflow or task.
 */
export type InputFrom =
  | string
  | {
      [k: string]: unknown;
    };
/**
 * A URI reference that identifies the error type.
 */
export type ErrorType = UriTemplate | RuntimeExpression;
/**
 * A JSON Pointer used to reference the component the error originates from.
 */
export type ErrorInstance = RuntimeExpression;
/**
 * A short, human-readable summary of the error.
 */
export type ErrorTitle = RuntimeExpression;
/**
 * A human-readable explanation specific to this occurrence of the error.
 */
export type ErrorDetails = RuntimeExpression;
/**
 * A discrete unit of work that contributes to achieving the overall objectives defined by the workflow.
 */
export type Task =
  | CallTask
  | DoTask
  | ForkTask
  | EmitTask
  | ForTask
  | ListenTask
  | RaiseTask
  | RunTask
  | SetTask
  | SwitchTask
  | TryTask
  | WaitTask;
/**
 * Defines the call to perform.
 */
export type CallTask =
  | CallAsyncAPI
  | CallGRPC
  | CallHTTP
  | CallOpenAPI
  | CallA2A
  | CallMCP
  | CallFunction
  | CallServerlessJob
  | CallServerlessFunction
  | CallServerlessContainer
  | CallObjectStorage
  | CallGenerativeApi;
/**
 * Defines the AsyncAPI call to perform.
 */
export type CallAsyncAPI = TaskBase & {
  call?: 'asyncapi';
  with?: AsyncApiArguments;
  [k: string]: unknown;
};
/**
 * A runtime expression, if any, used to determine whether or not the task should be run.
 */
export type TaskBaseIf = string;
/**
 * A runtime expression, if any, used to mutate and/or filter the output of the workflow or task.
 */
export type OutputAs =
  | string
  | {
      [k: string]: unknown;
    };
/**
 * A runtime expression, if any, used to export the output data to the context.
 */
export type ExportAs =
  | string
  | {
      [k: string]: unknown;
    };
export type TaskTimeout = Timeout | string;
export type Duration = DurationInline | RuntimeExpression | string;
/**
 * Represents different transition options for a workflow.
 */
export type FlowDirective = ('continue' | 'exit' | 'end') | string;
/**
 * The Async API call arguments.
 */
export type AsyncApiArguments = {
  [k: string]: unknown;
};
/**
 * Defines the GRPC call to perform.
 */
export type CallGRPC = TaskBase & {
  call?: 'grpc';
  with?: GRPCArguments;
  [k: string]: unknown;
};
/**
 * Defines the HTTP call to perform.
 */
export type CallHTTP = TaskBase & {
  call?: 'http';
  with?: HTTPArguments;
  toObjectStorage?: ObjectStorageUpload;
  [k: string]: unknown;
};
/**
 * A name/value mapping of the headers, if any, of the HTTP request to perform.
 */
export type HTTPHeaders =
  | {
      [k: string]: string;
    }
  | RuntimeExpression;
/**
 * A name/value mapping of the query parameters, if any, of the HTTP request to perform.
 */
export type HTTPQuery =
  | {
      [k: string]: string;
    }
  | RuntimeExpression;
/**
 * Defines the OpenAPI call to perform.
 */
export type CallOpenAPI = TaskBase & {
  call?: 'openapi';
  with?: OpenAPIArguments;
  [k: string]: unknown;
};
/**
 * Defines the A2A call to perform.
 */
export type CallA2A = TaskBase & {
  call?: 'a2a';
  with?: A2AArguments;
  [k: string]: unknown;
};
/**
 * The parameters object to send with the A2A method.
 */
export type WithA2AParameters =
  | {
      [k: string]: unknown;
    }
  | string;
/**
 * Defines the MCP call to perform.
 */
export type CallMCP = TaskBase & {
  call?: 'mcp';
  with?: MCPArguments;
  [k: string]: unknown;
};
/**
 * The MCP method parameters.
 */
export type McpMethodParameters =
  | {
      [k: string]: unknown;
    }
  | string;
/**
 * The transport to use to perform the MCP call.
 */
export type McpCallTransport = {
  [k: string]: unknown;
};
/**
 * Defines the function call to perform.
 */
export type CallFunction = TaskBase & {
  /**
   * The name of the function to call.
   */
  call?: string;
  with?: FunctionArguments;
  [k: string]: unknown;
};
/**
 * Defines the Serverless Job call to perform.
 */
export type CallServerlessJob = TaskBase & {
  call?: 'serverless_job';
  with?: ServerlessJobArguments;
  [k: string]: unknown;
};
/**
 * The command to execute on the Scaleway Serverless Job. Optional.
 */
export type StartupCommand = string[];
/**
 * Arguments to pass to the command. Optional.
 */
export type Args = string[];
/**
 * Defines the Serverless Function call to perform.
 */
export type CallServerlessFunction = TaskBase & {
  call?: 'serverless_function';
  with?: ServerlessFunctionArguments;
  toObjectStorage?: ObjectStorageUpload;
  [k: string]: unknown;
};
/**
 * A name/value mapping of the headers, if any, of the HTTP request to perform.
 */
export type ServerlessFunctionHTTPHeaders =
  | {
      [k: string]: string;
    }
  | RuntimeExpression;
/**
 * A name/value mapping of the query parameters, if any, of the HTTP request to perform.
 */
export type ServerlessFunctionHTTPQuery =
  | {
      [k: string]: string;
    }
  | RuntimeExpression;
/**
 * Defines the Serverless Container call to perform.
 */
export type CallServerlessContainer = TaskBase & {
  call?: 'serverless_container';
  with?: ServerlessContainerArguments;
  toObjectStorage?: ObjectStorageUpload;
  [k: string]: unknown;
};
/**
 * A name/value mapping of the headers, if any, of the HTTP request to perform.
 */
export type ServerlessContainerHTTPHeaders =
  | {
      [k: string]: string;
    }
  | RuntimeExpression;
/**
 * A name/value mapping of the query parameters, if any, of the HTTP request to perform.
 */
export type ServerlessContainerHTTPQuery =
  | {
      [k: string]: string;
    }
  | RuntimeExpression;
/**
 * Defines the Object Storage call to perform.
 */
export type CallObjectStorage = TaskBase & {
  call?: 'object_storage';
  with?: ObjectStorageArguments;
  [k: string]: unknown;
};
/**
 * The Object Storage call arguments.
 */
export type ObjectStorageArguments =
  | {
      getObject: ObjectStorageGetObjectArguments;
      [k: string]: unknown;
    }
  | {
      putObject: ObjectStoragePutObjectArguments;
      [k: string]: unknown;
    }
  | {
      listObjectV2: ObjectStorageListObjectV2Arguments;
      [k: string]: unknown;
    }
  | {
      deleteObject: ObjectStorageDeleteObjectArguments;
      [k: string]: unknown;
    };
/**
 * Defines the Generative API call to perform.
 */
export type CallGenerativeApi = TaskBase & {
  call?: 'generative_api';
  with?: GenerativeApiArguments;
  toObjectStorage?: ObjectStorageUpload;
  [k: string]: unknown;
};
/**
 * The Generative API call arguments.
 */
export type GenerativeApiArguments = {
  [k: string]: unknown;
};
/**
 * Allows to execute a list of tasks in sequence.
 */
export type DoTask = TaskBase & {
  do?: TaskList;
  [k: string]: unknown;
};
/**
 * Allows workflows to execute multiple tasks concurrently and optionally race them against each other, with a single possible winner, which sets the output of the task.
 */
export type ForkTask = TaskBase & {
  fork?: ForkTaskConfiguration;
  [k: string]: unknown;
};
/**
 * Allows workflows to publish events to event brokers or messaging systems, facilitating communication and coordination between different components and services.
 */
export type EmitTask = TaskBase & {
  emit?: EmitTaskConfiguration;
  [k: string]: unknown;
};
/**
 * Identifies the context in which an event happened. If not explicitly provided, runtime implementations generate it at emission time (e.g., from the workflow identity). If explicitly provided by the workflow author, the supplied value takes precedence.
 */
export type EventSource = UriTemplate | RuntimeExpression;
/**
 * When the event occured.
 */
export type EventTime = RuntimeExpression;
/**
 * The schema describing the event format.
 */
export type EventDataschema = UriTemplate | RuntimeExpression;
/**
 * The event payload data
 */
export type EventData =
  | RuntimeExpression
  | {
      [k: string]: unknown;
    };
/**
 * Allows workflows to iterate over a collection of items, executing a defined set of subtasks for each item in the collection. This task type is instrumental in handling scenarios such as batch processing, data transformation, and repetitive operations across datasets.
 */
export type ForTask = TaskBase & {
  for?: ForTaskConfiguration;
  /**
   * A runtime expression that represents the condition, if any, that must be met for the iteration to continue.
   */
  while?: string;
  do?: TaskList;
  [k: string]: unknown;
};
/**
 * A runtime expression or an inline array used to get the collection to enumerate.
 */
export type ForIn = string | ForInInlineArray;
/**
 * An inline array to enumerate.
 */
export type ForInInlineArray = {
  [k: string]: unknown;
}[];
/**
 * Provides a mechanism for workflows to await and react to external events, enabling event-driven behavior within workflow systems.
 */
export type ListenTask = TaskBase & {
  listen?: ListenTaskConfiguration;
  foreach?: SubscriptionIterator;
  [k: string]: unknown;
};
/**
 * Describe the event consumption strategy to adopt.
 */
export type EventConsumptionStrategy =
  | AllEventConsumptionStrategy
  | AnyEventConsumptionStrategy
  | OneEventConsumptionStrategy;
/**
 * A list containing all the events that must be consumed.
 */
export type AllEventConsumptionStrategyConfiguration = EventFilter[];
/**
 * A list containing any of the events to consume.
 */
export type AnyEventConsumptionStrategyConfiguration = EventFilter[];
export type AnyEventConsumptionStrategyUntil = string | AnyEventUntilConsumed;
export type AnyEventUntilConsumed = EventConsumptionStrategy & {
  until?: never;
  [k: string]: unknown;
};
/**
 * Intentionally triggers and propagates errors.
 */
export type RaiseTask = TaskBase & {
  raise?: RaiseTaskConfiguration;
  [k: string]: unknown;
};
export type RaiseTaskError = Error | string;
/**
 * Provides the capability to execute external containers, shell commands, scripts, workflows or serverless-containers.
 */
export type RunTask = TaskBase & {
  run?: RunTaskConfiguration;
  [k: string]: unknown;
};
/**
 * The configuration of the process to execute.
 */
export type RunTaskConfiguration = RunServerlessContainer | RunContainer | RunScript | RunShell | RunWorkflow;
/**
 * The tags of the serverless container. Optional.
 */
export type ServerlessContainerTags = string[];
/**
 * The command to execute on the serverless container. Optional.
 */
export type ServerlessContainerCommand = string[];
/**
 * The arguments to pass to the serverless container. Optional.
 */
export type ServerlessContainerArgs = string[];
/**
 * A list of the arguments, if any, passed as argv to the command or default container CMD
 */
export type ContainerArguments = string[];
/**
 * The configuration of the script to run.
 */
export type Script = InlineScript | ExternalScript;
/**
 * A list of the arguments, if any, to the shell command as argv
 */
export type ShellArguments = string[];
/**
 * A task used to set data.
 */
export type SetTask = TaskBase & {
  set?: SetTaskConfiguration;
  [k: string]: unknown;
};
/**
 * The data to set.
 */
export type SetTaskConfiguration =
  | {
      [k: string]: unknown;
    }
  | string;
/**
 * Enables conditional branching within workflows, allowing them to dynamically select different paths based on specified conditions or criteria.
 */
export type SwitchTask = TaskBase & {
  switch?: SwitchTaskConfiguration;
  [k: string]: unknown;
};
/**
 * The definition of the switch to use.
 *
 * @minItems 1
 */
export type SwitchTaskConfiguration = [SwitchItem, ...SwitchItem[]];
/**
 * Serves as a mechanism within workflows to handle errors gracefully, potentially retrying failed tasks before proceeding with alternate ones.
 */
export type TryTask = TaskBase & {
  try?: TaskList;
  catch?: TryTaskCatch;
  [k: string]: unknown;
};
export type TryTaskCatchRetry = RetryPolicy | string;
/**
 * The retry duration backoff.
 */
export type RetryBackoff = ConstantBackoff | ExponentialBackOff | LinearBackoff;
/**
 * Allows workflows to pause or delay their execution for a specified period of time.
 */
export type WaitTask = TaskBase & {
  wait?: Duration;
  [k: string]: unknown;
};
/**
 * List of named tasks to perform.
 */
export type TaskList = TaskItem[];
/**
 * The extensions of the workflow.
 */
export type UseExtensions = ExtensionItem[];
/**
 * The reusable secrets of the workflow.
 */
export type UseSecrets = string[];
export type WorkflowTimeout = Timeout | string;

/**
 * Open Workflow DSL - Workflow Schema.
 */
export interface Workflow {
  document: Document;
  input?: Input;
  use?: Use;
  do: TaskList;
  timeout?: WorkflowTimeout;
  output?: Output;
  schedule?: Schedule;
  evaluate?: Evaluate;
  [k: string]: unknown;
}
/**
 * Documents the workflow.
 */
export interface Document {
  /**
   * The version of the DSL used by the workflow.
   */
  dsl: string;
  /**
   * The namespace of the workflow.
   */
  namespace: string;
  /**
   * The name of the workflow.
   */
  name: string;
  /**
   * The semantic version of the workflow.
   */
  version: string;
  /**
   * The title of the workflow.
   */
  title?: string;
  /**
   * The Markdown summary of the workflow.
   */
  summary?: string;
  tags?: WorkflowTags;
  metadata?: WorkflowMetadata;
}
/**
 * A key/value mapping of the workflow tags, if any.
 */
export interface WorkflowTags {
  [k: string]: unknown;
}
/**
 * Holds additional information about the workflow.
 */
export interface WorkflowMetadata {
  [k: string]: unknown;
}
/**
 * Configures the input of a workflow or task.
 */
export interface Input {
  schema?: Schema;
  from?: InputFrom;
}
export interface SchemaInline {
  /**
   * The inline definition of the schema.
   */
  document: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface SchemaExternal {
  resource: ExternalResource;
  [k: string]: unknown;
}
/**
 * Represents an external resource.
 */
export interface ExternalResource {
  /**
   * The name of the external resource, if any.
   */
  name?: string;
  endpoint: Endpoint;
}
export interface EndpointConfiguration {
  uri: EndpointUri;
  authentication?: ReferenceableAuthenticationPolicy;
}
/**
 * The reference of the authentication policy to use.
 */
export interface AuthenticationPolicyReference {
  /**
   * The name of the authentication policy to use.
   */
  use: string;
  [k: string]: unknown;
}
/**
 * Use basic authentication.
 */
export interface BasicAuthenticationPolicy {
  basic: BasicAuthenticationPolicyConfiguration;
  [k: string]: unknown;
}
/**
 * Inline configuration of the basic authentication policy.
 */
export interface BasicAuthenticationProperties {
  /**
   * The username to use.
   */
  username: string;
  /**
   * The password to use.
   */
  password: string;
  [k: string]: unknown;
}
/**
 * Represents an authentication policy based on secrets.
 */
export interface SecretBasedAuthenticationPolicy {
  /**
   * The name of the authentication policy to use.
   */
  use: string;
}
/**
 * Use bearer authentication.
 */
export interface BearerAuthenticationPolicy {
  bearer: BearerAuthenticationPolicyConfiguration;
  [k: string]: unknown;
}
/**
 * Inline configuration of the bearer authentication policy.
 */
export interface BearerAuthenticationProperties {
  /**
   * The bearer token to use.
   */
  token: string;
  [k: string]: unknown;
}
/**
 * Use digest authentication.
 */
export interface DigestAuthenticationPolicy {
  digest: DigestAuthenticationPolicyConfiguration;
  [k: string]: unknown;
}
/**
 * Inline configuration of the digest authentication policy.
 */
export interface DigestAuthenticationProperties {
  /**
   * The username to use.
   */
  username: string;
  /**
   * The password to use.
   */
  password: string;
  [k: string]: unknown;
}
/**
 * Use OAuth2 authentication.
 */
export interface OAuth2AuthenticationPolicy {
  oauth2: OAuth2AuthenticationPolicyConfiguration;
  [k: string]: unknown;
}
/**
 * Inline configuration of the OAuth2 authentication policy.
 */
export interface OAuth2AuthenticationData {
  authority: UriTemplate;
  /**
   * The grant type to use.
   */
  grant:
    | 'authorization_code'
    | 'client_credentials'
    | 'password'
    | 'refresh_token'
    | 'urn:ietf:params:oauth:grant-type:token-exchange';
  client?: OAuth2AuthenticationDataClient;
  request?: OAuth2TokenRequest;
  issuers?: OAuth2Issuers;
  scopes?: OAuth2AuthenticationDataScopes;
  audiences?: OAuth2AuthenticationDataAudiences;
  /**
   * The username to use. Used only if the grant type is Password.
   */
  username?: string;
  /**
   * The password to use. Used only if the grant type is Password.
   */
  password?: string;
  subject?: OAuth2TokenDefinition;
  actor?: OAuth2TokenDefinition;
  [k: string]: unknown;
}
/**
 * The definition of an OAuth2 client.
 */
export interface OAuth2AuthenticationDataClient {
  /**
   * The client id to use.
   */
  id?: string;
  /**
   * The client secret to use, if any.
   */
  secret?: string;
  /**
   * A JWT containing a signed assertion with your application credentials.
   */
  assertion?: string;
  /**
   * The authentication method to use to authenticate the client.
   */
  authentication?: 'client_secret_basic' | 'client_secret_post' | 'client_secret_jwt' | 'private_key_jwt' | 'none';
}
/**
 * The configuration of an OAuth2 token request
 */
export interface OAuth2TokenRequest {
  encoding?: 'application/x-www-form-urlencoded' | 'application/json';
  [k: string]: unknown;
}
/**
 * Represents an OAuth2 token.
 */
export interface OAuth2TokenDefinition {
  /**
   * The security token to use.
   */
  token: string;
  /**
   * The type of the security token to use.
   */
  type: string;
}
/**
 * The endpoint configurations for OAuth2.
 */
export interface OAuth2AuthenticationPropertiesEndpoints {
  /**
   * The relative path to the token endpoint. Defaults to `/oauth2/token`.
   */
  token?: string;
  /**
   * The relative path to the revocation endpoint. Defaults to `/oauth2/revoke`.
   */
  revocation?: string;
  /**
   * The relative path to the introspection endpoint. Defaults to `/oauth2/introspect`.
   */
  introspection?: string;
  [k: string]: unknown;
}
/**
 * Use OpenIdConnect authentication.
 */
export interface OpenIdConnectAuthenticationPolicy {
  oidc: OpenIdConnectAuthenticationPolicyConfiguration;
  [k: string]: unknown;
}
/**
 * Inline configuration of the OAuth2 authentication policy.
 */
export interface OpenIdConnectAuthenticationProperties {
  authority: UriTemplate;
  /**
   * The grant type to use.
   */
  grant:
    | 'authorization_code'
    | 'client_credentials'
    | 'password'
    | 'refresh_token'
    | 'urn:ietf:params:oauth:grant-type:token-exchange';
  client?: OAuth2AuthenticationDataClient;
  request?: OAuth2TokenRequest;
  issuers?: OAuth2Issuers;
  scopes?: OAuth2AuthenticationDataScopes;
  audiences?: OAuth2AuthenticationDataAudiences;
  /**
   * The username to use. Used only if the grant type is Password.
   */
  username?: string;
  /**
   * The password to use. Used only if the grant type is Password.
   */
  password?: string;
  subject?: OAuth2TokenDefinition;
  actor?: OAuth2TokenDefinition;
}
/**
 * Defines the reusable components of the workflow.
 */
export interface Use {
  authentications?: UseAuthentications;
  errors?: UseErrors;
  extensions?: UseExtensions;
  functions?: UseFunctions;
  retries?: UseRetries;
  secrets?: UseSecrets;
  timeouts?: UseTimeouts;
  catalogs?: UseCatalogs;
}
/**
 * The reusable authentication policies of the workflow.
 */
export interface UseAuthentications {
  [k: string]: AuthenticationPolicy;
}
/**
 * The reusable errors of the workflow.
 */
export interface UseErrors {
  [k: string]: Error;
}
/**
 * Represents an error.
 */
export interface Error {
  type: ErrorType;
  /**
   * The status code generated by the origin for this occurrence of the error.
   */
  status: number;
  instance?: ErrorInstance;
  title?: ErrorTitle;
  detail?: ErrorDetails;
}
export interface ExtensionItem {
  [k: string]: Extension;
}
/**
 * The definition of an extension.
 */
export interface Extension {
  /**
   * The type of task to extend.
   */
  extend:
    | 'call'
    | 'composite'
    | 'emit'
    | 'for'
    | 'listen'
    | 'raise'
    | 'run'
    | 'set'
    | 'switch'
    | 'try'
    | 'wait'
    | 'all';
  /**
   * A runtime expression, if any, used to determine whether or not the extension should apply in the specified context.
   */
  when?: string;
  before?: TaskList;
  after?: TaskList;
}
export interface TaskItem {
  [k: string]: Task;
}
/**
 * An object inherited by all tasks.
 */
export interface TaskBase {
  if?: TaskBaseIf;
  input?: Input;
  output?: Output;
  export?: Export;
  timeout?: TaskTimeout;
  then?: FlowDirective;
  metadata?: TaskMetadata;
  [k: string]: unknown;
}
/**
 * Configures the output of a workflow or task.
 */
export interface Output {
  schema?: Schema;
  as?: OutputAs;
}
/**
 * Set the content of the context. .
 */
export interface Export {
  schema?: Schema;
  as?: ExportAs;
}
/**
 * The definition of a timeout.
 */
export interface Timeout {
  after: Duration;
}
/**
 * The inline definition of a duration.
 */
export interface DurationInline {
  /**
   * Number of days, if any.
   */
  days?: number;
  /**
   * Number of days, if any.
   */
  hours?: number;
  /**
   * Number of minutes, if any.
   */
  minutes?: number;
  /**
   * Number of seconds, if any.
   */
  seconds?: number;
  /**
   * Number of milliseconds, if any.
   */
  milliseconds?: number;
}
/**
 * Holds additional information about the task.
 */
export interface TaskMetadata {
  [k: string]: unknown;
}
/**
 * The GRPC call arguments.
 */
export interface GRPCArguments {
  proto: ExternalResource;
  service: WithGRPCService;
  /**
   * The name of the method to call on the defined GRPC service.
   */
  method: string;
  arguments?: WithGRPCArguments;
}
export interface WithGRPCService {
  /**
   * The name of the GRPC service to call.
   */
  name: string;
  /**
   * The hostname of the GRPC service to call.
   */
  host: string;
  /**
   * The port number of the GRPC service to call.
   */
  port?: number;
  authentication?: ReferenceableAuthenticationPolicy;
}
/**
 * The arguments, if any, to call the method with.
 */
export interface WithGRPCArguments {
  [k: string]: unknown;
}
/**
 * The HTTP call arguments.
 */
export interface HTTPArguments {
  /**
   * The HTTP method of the HTTP request to perform.
   */
  method: string;
  endpoint: Endpoint;
  headers?: HTTPHeaders;
  body?: HTTPBody;
  query?: HTTPQuery;
  /**
   * The http call output format. Defaults to 'content'.
   */
  output?: 'raw' | 'content' | 'response';
  /**
   * Specifies whether redirection status codes (`300–399`) should be treated as errors.
   */
  redirect?: boolean;
}
/**
 * The body, if any, of the HTTP request to perform.
 */
export interface HTTPBody {
  [k: string]: unknown;
}
/**
 * Configures a toObjectStorage upload that persists a large task output to Scaleway Object Storage. The response body is streamed directly to Object Storage via multipart upload and a small reference map is returned instead of the inline content, so it never hits the workflow payload size limit (900 KB). The maximum upload size is 5 GB per file.
 */
export interface ObjectStorageUpload {
  scaleway: ObjectStorageScalewayArguments;
  /**
   * The name of the Scaleway Object Storage bucket to write to.
   */
  bucket: string;
  /**
   * The key (path) of the object to write.
   */
  key: string;
  metadata?: ObjectStorageUploadMetadata;
  /**
   * The content type, if any, of the uploaded object.
   */
  contentType?: string;
  /**
   * A simplified JSONPath selector, if any, to extract and upload only a sub-path of the JSON response. Supported syntax: 'text', 'a.b.c', 'arr[0]', '[0].field', 'choices[0].message.content'. Not supported: wildcards, filters, recursive descent.
   */
  jsonPath?: string;
}
/**
 * The Scaleway Object Storage provider configuration.
 */
export interface ObjectStorageScalewayArguments {
  /**
   * The region of the Scaleway Object Storage resource.
   */
  region: string;
}
/**
 * A key/value mapping of the metadata, if any, to attach to the uploaded object.
 */
export interface ObjectStorageUploadMetadata {
  [k: string]: string;
}
/**
 * The OpenAPI call arguments.
 */
export interface OpenAPIArguments {
  document: ExternalResource;
  /**
   * The id of the OpenAPI operation to call.
   */
  operationId: string;
  parameters?: WithOpenAPIParameters;
  authentication?: ReferenceableAuthenticationPolicy;
  /**
   * The http call output format. Defaults to 'content'.
   */
  output?: 'raw' | 'content' | 'response';
  /**
   * Specifies whether redirection status codes (`300–399`) should be treated as errors.
   */
  redirect?: boolean;
}
/**
 * A name/value mapping of the parameters of the OpenAPI operation to call.
 */
export interface WithOpenAPIParameters {
  [k: string]: unknown;
}
/**
 * The A2A call arguments.
 */
export interface A2AArguments {
  agentCard?: ExternalResource;
  server?: Endpoint;
  /**
   * The A2A method to send.
   */
  method:
    | 'message/send'
    | 'message/stream'
    | 'tasks/get'
    | 'tasks/list'
    | 'tasks/cancel'
    | 'tasks/resubscribe'
    | 'tasks/pushNotificationConfig/set'
    | 'tasks/pushNotificationConfig/get'
    | 'tasks/pushNotificationConfig/list'
    | 'tasks/pushNotificationConfig/delete'
    | 'agent/getAuthenticatedExtendedCard';
  parameters?: WithA2AParameters;
}
/**
 * The MCP call arguments.
 */
export interface MCPArguments {
  /**
   * The version of the MCP protocol to use.
   */
  protocolVersion?: string;
  /**
   * The MCP method to call.
   */
  method:
    | 'tools/list'
    | 'tools/call'
    | 'prompts/list'
    | 'prompts/get'
    | 'resources/list'
    | 'resources/read'
    | 'resources/templates/list';
  parameters?: McpMethodParameters;
  timeout?: Duration;
  transport: McpCallTransport;
  client?: McpClient;
  [k: string]: unknown;
}
/**
 * Describes the client used to perform the MCP call.
 */
export interface McpClient {
  /**
   * The name of the client used to connect to the MCP server.
   */
  name: string;
  /**
   * The version of the client used to connect to the MCP server.
   */
  version: string;
  [k: string]: unknown;
}
/**
 * A name/value mapping of the parameters, if any, to call the function with.
 */
export interface FunctionArguments {
  [k: string]: unknown;
}
/**
 * The ServerlessJob call arguments.
 */
export interface ServerlessJobArguments {
  /**
   * The id of the serverless job to call.
   */
  id: string;
  /**
   * The region of the serverless job to call.
   */
  region: string;
  startupCommand?: StartupCommand;
  args?: Args;
  [k: string]: unknown;
}
/**
 * The ServerlessFunction call arguments.
 */
export interface ServerlessFunctionArguments {
  /**
   * The id of the serverless function to call.
   */
  id: string;
  /**
   * The region of the serverless function to call.
   */
  region: string;
  /**
   * The HTTP method of the HTTP request to perform.
   */
  method: string;
  headers?: ServerlessFunctionHTTPHeaders;
  body?: ServerlessFunctionHTTPBody;
  query?: ServerlessFunctionHTTPQuery;
  /**
   * The http call output format. Defaults to 'content'.
   */
  output?: 'raw' | 'content' | 'response';
  /**
   * Specifies whether redirection status codes (`300–399`) should be treated as errors.
   */
  redirect?: boolean;
}
/**
 * The body, if any, of the HTTP request to perform.
 */
export interface ServerlessFunctionHTTPBody {
  [k: string]: unknown;
}
/**
 * The ServerlessContainer call arguments.
 */
export interface ServerlessContainerArguments {
  /**
   * The id of the serverless container to call.
   */
  containerId?: string;
  /**
   * The name of the serverless container to call.
   */
  name?: string;
  /**
   * The namespace id of the serverless container to call.
   */
  namespaceId?: string;
  /**
   * The namespace name of the serverless container to call.
   */
  namespaceName?: string;
  /**
   * The region of the serverless container to call.
   */
  region: string;
  /**
   * The HTTP method of the HTTP request to perform.
   */
  method: string;
  headers?: ServerlessContainerHTTPHeaders;
  body?: ServerlessContainerHTTPBody;
  query?: ServerlessContainerHTTPQuery;
  /**
   * The http call output format. Defaults to 'content'.
   */
  output?: 'raw' | 'content' | 'response';
  /**
   * Specifies whether redirection status codes (`300–399`) should be treated as errors.
   */
  redirect?: boolean;
}
/**
 * The body, if any, of the HTTP request to perform.
 */
export interface ServerlessContainerHTTPBody {
  [k: string]: unknown;
}
/**
 * The Object Storage getObject call arguments.
 */
export interface ObjectStorageGetObjectArguments {
  /**
   * The name of the Scaleway Object Storage bucket to read from.
   */
  bucket: string;
  /**
   * The key (path) of the object to read.
   */
  key: string;
  /**
   * The output format. Defaults to 'content'.
   */
  output?: 'raw' | 'content' | 'response';
  [k: string]: unknown;
}
/**
 * The Object Storage putObject call arguments.
 */
export interface ObjectStoragePutObjectArguments {
  /**
   * The name of the Scaleway Object Storage bucket to write to.
   */
  bucket: string;
  /**
   * The key (path) of the object to write.
   */
  key: string;
  /**
   * The input runtime expression to use for creating the input of the Object Storage resource to call.
   */
  input?: string;
  metadata?: Metadata;
  /**
   * The content type of the Object Storage resource to set.
   */
  contentType?: string;
  [k: string]: unknown;
}
/**
 * A name/value mapping of the metadata, if any, to set on the Object Storage resource.
 */
export interface Metadata {
  [k: string]: unknown;
}
/**
 * The Object Storage listObjectV2 call arguments.
 */
export interface ObjectStorageListObjectV2Arguments {
  /**
   * The name of the Scaleway Object Storage bucket to list objects from.
   */
  bucket: string;
  /**
   * Limits the response to keys that begin with the specified prefix.
   */
  prefix?: string;
  /**
   * A character used to group keys, such as '/'.
   */
  delimiter?: string;
  /**
   * The maximum number of keys returned in the response. Defaults to 1000.
   */
  maxKeys?: number;
  /**
   * Specifies whether to return the owner of each object in the response.
   */
  fetchOwner?: boolean;
  [k: string]: unknown;
}
/**
 * The Object Storage deleteObject call arguments.
 */
export interface ObjectStorageDeleteObjectArguments {
  /**
   * The name of the Scaleway Object Storage bucket to delete from.
   */
  bucket: string;
  /**
   * The key (path) of the object to delete.
   */
  key: string;
  /**
   * Deletes the object only if its ETag matches the specified value. Set to '*' to match any ETag.
   */
  ifMatch?: string;
  [k: string]: unknown;
}
/**
 * The configuration of the branches to perform concurrently.
 */
export interface ForkTaskConfiguration {
  branches: TaskList;
  /**
   * Indicates whether or not the concurrent tasks are racing against each other, with a single possible winner, which sets the composite output of the task.
   */
  compete?: boolean;
}
/**
 * The configuration of an event emission.
 */
export interface EmitTaskConfiguration {
  event: EmitEventDefinition;
}
/**
 * The definition of the event to emit.
 */
export interface EmitEventDefinition {
  with?: EmitEventWith;
  [k: string]: unknown;
}
/**
 * Defines the properties of event to emit.
 */
export interface EmitEventWith {
  /**
   * The unique identifier of the event.
   */
  id?: string;
  source?: EventSource;
  /**
   * This attribute contains a value describing the type of event related to the originating occurrence.
   */
  type: string;
  time?: EventTime;
  /**
   * The subject of the event.
   */
  subject?: string;
  /**
   * Content type of data value. This attribute enables data to carry any type of content, whereby format and encoding might differ from that of the chosen event format.
   */
  datacontenttype?: string;
  dataschema?: EventDataschema;
  data?: EventData;
  [k: string]: unknown;
}
/**
 * The definition of the loop that iterates over a range of values.
 */
export interface ForTaskConfiguration {
  /**
   * The name of the variable used to store the current item being enumerated.
   */
  each?: string;
  in: ForIn;
  /**
   * The name of the variable used to store the index of the current item being enumerated.
   */
  at?: string;
}
/**
 * The configuration of the listener to use.
 */
export interface ListenTaskConfiguration {
  to: EventConsumptionStrategy;
  /**
   * Specifies how events are read during the listen operation.
   */
  read?: 'data' | 'envelope' | 'raw';
}
export interface AllEventConsumptionStrategy {
  all: AllEventConsumptionStrategyConfiguration;
  [k: string]: unknown;
}
/**
 * An event filter is a mechanism used to selectively process or handle events based on predefined criteria, such as event type, source, or specific attributes.
 */
export interface EventFilter {
  with: WithEvent;
  correlate?: EventFilterCorrelate;
}
/**
 * An event filter is a mechanism used to selectively process or handle events based on predefined criteria, such as event type, source, or specific attributes.
 */
export interface WithEvent {
  /**
   * The unique identifier of the event.
   */
  id?: string;
  source?: EventSource;
  /**
   * This attribute contains a value describing the type of event related to the originating occurrence.
   */
  type?: string;
  time?: EventTime;
  /**
   * The subject of the event.
   */
  subject?: string;
  /**
   * Content type of data value. This attribute enables data to carry any type of content, whereby format and encoding might differ from that of the chosen event format.
   */
  datacontenttype?: string;
  dataschema?: EventDataschema;
  data?: EventData;
  [k: string]: unknown;
}
/**
 * A correlation is a link between events and data, established by mapping event attributes to specific data attributes, allowing for coordinated processing or handling based on event characteristics.
 */
export interface EventFilterCorrelate {
  [k: string]: {
    /**
     * A runtime expression used to extract the correlation value from the filtered event.
     */
    from: string;
    /**
     * A constant or a runtime expression, if any, used to determine whether or not the extracted correlation value matches expectations. If not set, the first extracted value will be used as the correlation expectation.
     */
    expect?: string;
    [k: string]: unknown;
  };
}
export interface AnyEventConsumptionStrategy {
  any: AnyEventConsumptionStrategyConfiguration;
  until?: AnyEventConsumptionStrategyUntil;
  [k: string]: unknown;
}
export interface OneEventConsumptionStrategy {
  one: EventFilter;
  [k: string]: unknown;
}
/**
 * Configures the iteration over each item (event or message) consumed by a subscription.
 */
export interface SubscriptionIterator {
  /**
   * The name of the variable used to store the current item being enumerated.
   */
  item?: string;
  /**
   * The name of the variable used to store the index of the current item being enumerated.
   */
  at?: string;
  do?: TaskList;
  output?: Output;
  export?: Export;
}
/**
 * The definition of the error to raise.
 */
export interface RaiseTaskConfiguration {
  error: RaiseTaskError;
}
/**
 * Enables the execution of a Scaleway ServerlessContainer.
 */
export interface RunServerlessContainer {
  serverless_container: ServerlessContainer;
  [k: string]: unknown;
}
/**
 * The configuration of the serverless-container to run.
 */
export interface ServerlessContainer {
  /**
   * The action to perform on the serverless container. Must be one of: `deploy`, `delete`, or `get`.
   */
  action: 'deploy' | 'delete' | 'get';
  ignoreErrors?: ServerlessContainerIgnoreErrors;
  /**
   * The ID of the serverless container. Required when action is `delete` or `get` and `name` is not provided. Must not be set when action is `deploy`.
   */
  containerId?: string;
  /**
   * The name of the serverless container. Required when action is `deploy`. For `delete` or `get` actions, either `name` or `containerId` must be provided (mutually exclusive).
   */
  name?: string;
  /**
   * The namespace ID of the serverless container. Either `namespaceId` or `namespaceName` must be provided (mutually exclusive).
   */
  namespaceId?: string;
  /**
   * The namespace name of the serverless container. Either `namespaceId` or `namespaceName` must be provided (mutually exclusive).
   */
  namespaceName?: string;
  /**
   * The region of the serverless container. Required for all actions.
   */
  region: string;
  /**
   * The description of the serverless container. Optional.
   */
  description?: string;
  /**
   * The image URL of the serverless container. Required when action is `deploy` and `scalewayRegistryImage` is not provided. Mutually exclusive with `scalewayRegistryImage`.
   */
  imageUrl?: string;
  scalewayRegistryImage?: ScalewayRegistryImage;
  /**
   * The port of the serverless container. Required when action is `deploy`.
   */
  port?: number;
  /**
   * The minimum scale of the serverless container. Required when action is `deploy`.
   */
  minScale?: number;
  /**
   * The maximum scale of the serverless container. Required when action is `deploy`.
   */
  maxScale?: number;
  /**
   * The memory limit in bytes of the serverless container. Optional.
   */
  memoryLimitBytes?: number;
  /**
   * The mVCPU limit of the serverless container. Optional.
   */
  mvcpuLimit?: number;
  /**
   * The timeout of the serverless container in seconds. Optional.
   */
  timeout?: number;
  /**
   * The privacy of the serverless container. Required when action is `deploy`. Must be one of: `public` or `private`.
   */
  privacy?: 'public' | 'private';
  /**
   * The protocol of the serverless container. Required when action is `deploy`. Must be one of: `http1` or `h2c`.
   */
  protocol?: 'http1' | 'h2c';
  /**
   * Whether to use HTTPS connections only. Optional.
   */
  httpsConnectionsOnly?: boolean;
  /**
   * The sandbox version of the serverless container. Required when action is `deploy`. Must be one of: `v1` or `v2`.
   */
  sandbox?: 'v1' | 'v2';
  /**
   * The local storage limit in bytes of the serverless container. Optional.
   */
  localStorageLimitBytes?: number;
  tags?: ServerlessContainerTags;
  /**
   * The private network ID of the serverless container. Optional.
   */
  privateNetworkId?: string;
  command?: ServerlessContainerCommand;
  args?: ServerlessContainerArgs;
  environmentVariables?: ServerlessContainerEnvironmentVariables;
  secretEnvironmentVariables?: ServerlessContainerSecretEnvironmentVariables;
  scalingOption?: ServerlessContainerScalingOption;
  livenessProbe?: ServerlessContainerProbe;
  startupProbe?: ServerlessContainerProbe;
}
/**
 * Configuration for ignoring specific errors. Use `onDeploy` only when action is `deploy`, and `onDelete` only when action is `delete`.
 */
export interface ServerlessContainerIgnoreErrors {
  onDeploy?: ServerlessContainerIgnoreDeployErrors;
  onDelete?: ServerlessContainerIgnoreDeleteErrors;
  [k: string]: unknown;
}
/**
 * Configuration for ignoring deploy errors. Only valid when action is `deploy`.
 */
export interface ServerlessContainerIgnoreDeployErrors {
  /**
   * Whether to ignore already exists errors.
   */
  alreadyExists?: boolean;
  [k: string]: unknown;
}
/**
 * Configuration for ignoring delete errors. Only valid when action is `delete`.
 */
export interface ServerlessContainerIgnoreDeleteErrors {
  /**
   * Whether to ignore not exists errors.
   */
  notExists?: boolean;
  [k: string]: unknown;
}
/**
 * The Scaleway registry image configuration. Required when action is `deploy` and `imageUrl` is not provided. Mutually exclusive with `imageUrl`.
 */
export interface ScalewayRegistryImage {
  /**
   * The registry namespace.
   */
  registryNamespace: string;
  /**
   * The registry region.
   */
  registryRegion: string;
  /**
   * The image name.
   */
  image: string;
  /**
   * The image tag.
   */
  tag?: string;
}
/**
 * The environment variables of the serverless container. Optional.
 */
export interface ServerlessContainerEnvironmentVariables {
  [k: string]: string;
}
/**
 * The secret environment variables of the serverless container. Optional.
 */
export interface ServerlessContainerSecretEnvironmentVariables {
  [k: string]: string;
}
/**
 * The scaling option of the serverless container. Optional.
 */
export interface ServerlessContainerScalingOption {
  /**
   * The scaling rule. Must be one of: `ConcurrentRequestsThreshold`, `CpuUsageThreshold`, or `MemoryUsageThreshold`.
   */
  scalingRule: 'ConcurrentRequestsThreshold' | 'CpuUsageThreshold' | 'MemoryUsageThreshold';
  /**
   * The scaling value. Required.
   */
  scalingValue: number;
}
/**
 * The configuration of a serverless container probe (liveness or startup).
 */
export interface ServerlessContainerProbe {
  /**
   * The number of consecutive failures before the probe is considered failed.
   */
  failureThreshold: number;
  /**
   * The duration between probe attempts.
   */
  interval: string;
  /**
   * The timeout duration for probe attempts.
   */
  timeout: string;
  /**
   * The type of health check probe to use.
   */
  healthCheckProbe: 'http' | 'tcp';
  /**
   * The HTTP path for HTTP health check probes.
   */
  pathProbeHttp?: string;
}
/**
 * Enables the execution of external processes encapsulated within a containerized environment.
 */
export interface RunContainer {
  container: Container;
  [k: string]: unknown;
}
/**
 * The configuration of the container to run.
 */
export interface Container {
  /**
   * The name of the container image to run.
   */
  image: string;
  /**
   * A runtime expression, if any, used to give specific name to the container.
   */
  name?: string;
  /**
   * The command, if any, to execute on the container.
   */
  command?: string;
  ports?: ContainerPorts;
  volumes?: ContainerVolumes;
  environment?: ContainerEnvironment;
  /**
   * A runtime expression, if any, passed as standard input (stdin) to the command or default container CMD
   */
  stdin?: string;
  arguments?: ContainerArguments;
  lifetime?: ContainerLifetime;
  /**
   * Policy that controls how the image of the container should be pulled from the registry. Defaults to `ifNotPresent`
   */
  pullPolicy?: 'ifNotPresent' | 'always' | 'never';
}
/**
 * The container port mappings, if any.
 */
export interface ContainerPorts {
  [k: string]: unknown;
}
/**
 * The container volume mappings, if any.
 */
export interface ContainerVolumes {
  [k: string]: unknown;
}
/**
 * A key/value mapping of the environment variables, if any, to use when running the configured process.
 */
export interface ContainerEnvironment {
  [k: string]: unknown;
}
/**
 * The configuration of a container lifetime
 */
export interface ContainerLifetime {
  /**
   * The container cleanup policy to use
   */
  cleanup: 'always' | 'never' | 'eventually';
  after?: Duration;
}
/**
 * Enables the execution of custom scripts or code within a workflow, empowering workflows to perform specialized logic, data processing, or integration tasks by executing user-defined scripts written in various programming languages.
 */
export interface RunScript {
  script: Script;
  [k: string]: unknown;
}
/**
 * The script code.
 */
export interface InlineScript {
  code: string;
  [k: string]: unknown;
}
/**
 * The resource of the script.
 */
export interface ExternalScript {
  source: ExternalResource;
  [k: string]: unknown;
}
/**
 * Enables the execution of shell commands within a workflow, enabling workflows to interact with the underlying operating system and perform system-level operations, such as file manipulation, environment configuration, or system administration tasks.
 */
export interface RunShell {
  shell: Shell;
  [k: string]: unknown;
}
/**
 * The configuration of the shell command to run.
 */
export interface Shell {
  /**
   * The shell command to run.
   */
  command: string;
  /**
   * A runtime expression, if any, to the shell command as standard input (stdin).
   */
  stdin?: string;
  arguments?: ShellArguments;
  environment?: ShellEnvironment;
}
/**
 * A key/value mapping of the environment variables, if any, to use when running the configured process.
 */
export interface ShellEnvironment {
  [k: string]: unknown;
}
/**
 * Enables the invocation and execution of nested workflows within a parent workflow, facilitating modularization, reusability, and abstraction of complex logic or business processes by encapsulating them into standalone workflow units.
 */
export interface RunWorkflow {
  workflow: SubflowConfiguration;
  [k: string]: unknown;
}
/**
 * The configuration of the workflow to run.
 */
export interface SubflowConfiguration {
  /**
   * The namespace the workflow to run belongs to.
   */
  namespace: string;
  /**
   * The name of the workflow to run.
   */
  name: string;
  /**
   * The version of the workflow to run. Defaults to latest.
   */
  version: string;
  input?: SubflowInput;
}
/**
 * The data, if any, to pass as input to the workflow to execute. The value should be validated against the target input schema of the workflow, if specified.
 */
export interface SubflowInput {
  [k: string]: unknown;
}
export interface SwitchItem {
  [k: string]: SwitchCase;
}
/**
 * The definition of a case within a switch task, defining a condition and corresponding tasks to execute if the condition is met.
 */
export interface SwitchCase {
  /**
   * A runtime expression used to determine whether or not the case matches.
   */
  when?: string;
  then: FlowDirective;
  [k: string]: unknown;
}
/**
 * The object used to define the errors to catch.
 */
export interface TryTaskCatch {
  errors?: CatchErrors;
  /**
   * The name of the runtime expression variable to save the error as. Defaults to 'error'.
   */
  as?: string;
  /**
   * A runtime expression used to determine whether to catch the filtered error.
   */
  when?: string;
  /**
   * A runtime expression used to determine whether not to catch the filtered error.
   */
  exceptWhen?: string;
  retry?: TryTaskCatchRetry;
  do?: TaskList;
  then?: FlowDirective;
}
/**
 * static error filter
 */
export interface CatchErrors {
  with?: ErrorFilter;
  [k: string]: unknown;
}
/**
 * Error filtering base on static values. For error filtering on dynamic values, use catch.when property
 */
export interface ErrorFilter {
  /**
   * if present, means this value should be used for filtering
   */
  type?: string;
  /**
   * if present, means this value should be used for filtering
   */
  status?: number;
  /**
   * if present, means this value should be used for filtering
   */
  instance?: string;
  /**
   * if present, means this value should be used for filtering
   */
  title?: string;
  /**
   * if present, means this value should be used for filtering
   */
  detail?: string;
  [k: string]: unknown;
}
/**
 * Defines a retry policy.
 */
export interface RetryPolicy {
  /**
   * A runtime expression, if any, used to determine whether or not to retry running the task, in a given context.
   */
  when?: string;
  /**
   * A runtime expression used to determine whether or not to retry running the task, in a given context.
   */
  exceptWhen?: string;
  delay?: Duration;
  backoff?: RetryBackoff;
  limit?: RetryLimit;
  jitter?: RetryPolicyJitter;
}
export interface ConstantBackoff {
  /**
   * The definition of the constant backoff to use, if any.
   */
  constant: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface ExponentialBackOff {
  /**
   * The definition of the exponential backoff to use, if any.
   */
  exponential: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface LinearBackoff {
  /**
   * The definition of the linear backoff to use, if any.
   */
  linear: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
/**
 * The retry limit, if any.
 */
export interface RetryLimit {
  attempt?: RetryLimitAttempt;
  duration?: Duration;
}
export interface RetryLimitAttempt {
  /**
   * The number of retries after the initial attempt, if any. A value of 0 runs the tried tasks once.
   */
  count?: number;
  duration?: Duration;
}
/**
 * The parameters, if any, that control the randomness or variability of the delay between retry attempts.
 */
export interface RetryPolicyJitter {
  from: Duration;
  to: Duration;
}
/**
 * The reusable functions of the workflow.
 */
export interface UseFunctions {
  [k: string]: Task;
}
/**
 * The reusable retry policies of the workflow.
 */
export interface UseRetries {
  [k: string]: RetryPolicy;
}
/**
 * The reusable timeouts of the workflow.
 */
export interface UseTimeouts {
  [k: string]: Timeout;
}
/**
 * The reusable catalogs of the workflow.
 */
export interface UseCatalogs {
  [k: string]: Catalog;
}
/**
 * The definition of a resource catalog.
 */
export interface Catalog {
  endpoint: Endpoint;
}
/**
 * Schedules the workflow.
 */
export interface Schedule {
  every?: Duration;
  /**
   * Specifies the schedule using a cron expression, e.g., '0 0 * * *' for daily at midnight.
   */
  cron?: string;
  after?: Duration;
  on?: EventConsumptionStrategy;
  /**
   * Specifies how consumed events are read when the workflow is triggered by events. Supported values are 'data' (reads the event data), 'envelope' (reads the event envelope, including context attributes), and 'raw' (reads the event raw data). Defaults to 'data'.
   */
  read?: 'data' | 'envelope' | 'raw';
}
/**
 * Configures the runtime expression evaluation of the workflow.
 */
export interface Evaluate {
  /**
   * The language used for writing runtime expressions. Defaults to 'jq'.
   */
  language?: string;
  /**
   * The runtime expression evaluation mode. Defaults to 'strict'.
   */
  mode?: 'strict' | 'loose';
}
