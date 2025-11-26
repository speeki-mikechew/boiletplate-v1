/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "query NicoleGptSession($input: NicoleGptSessionInput!) {\n  chat: nicoleGptSession(input: $input) {\n    ...NicoleGPTSession\n  }\n}\n\nmutation NicoleGptSessionInitialize($input: NicoleGptSessionInitializeInput!) {\n  chat: nicoleGptSessionInitialize(input: $input) {\n    ...NicoleGPTSession\n  }\n}\n\nmutation NicoleGptSessionContinue($input: NicoleGptSessionContinueInput!) {\n  chat: nicoleGptSessionContinue(input: $input) {\n    ...NicoleGPTSession\n  }\n}": typeof types.NicoleGptSessionDocument,
    "fragment NicoleGPTSession on NicoleGptSession {\n  uuid\n  description\n  entries(input: {paging: {limit: 100, offset: 1}}) {\n    nodes {\n      ...NicoleGPTSessionEntry\n    }\n  }\n}": typeof types.NicoleGptSessionFragmentDoc,
    "fragment NicoleGPTSessionEntry on NicoleGptSessionEntry {\n  uuid\n  content\n  isAssistant\n  sourcesUsed\n}": typeof types.NicoleGptSessionEntryFragmentDoc,
    "fragment SessionPayload on SessionPayload {\n  refreshToken\n  sessionToken\n}": typeof types.SessionPayloadFragmentDoc,
    "mutation RefreshSession($token: JWT!) {\n  refreshSession(token: $token) {\n    ...SessionPayload\n  }\n}": typeof types.RefreshSessionDocument,
};
const documents: Documents = {
    "query NicoleGptSession($input: NicoleGptSessionInput!) {\n  chat: nicoleGptSession(input: $input) {\n    ...NicoleGPTSession\n  }\n}\n\nmutation NicoleGptSessionInitialize($input: NicoleGptSessionInitializeInput!) {\n  chat: nicoleGptSessionInitialize(input: $input) {\n    ...NicoleGPTSession\n  }\n}\n\nmutation NicoleGptSessionContinue($input: NicoleGptSessionContinueInput!) {\n  chat: nicoleGptSessionContinue(input: $input) {\n    ...NicoleGPTSession\n  }\n}": types.NicoleGptSessionDocument,
    "fragment NicoleGPTSession on NicoleGptSession {\n  uuid\n  description\n  entries(input: {paging: {limit: 100, offset: 1}}) {\n    nodes {\n      ...NicoleGPTSessionEntry\n    }\n  }\n}": types.NicoleGptSessionFragmentDoc,
    "fragment NicoleGPTSessionEntry on NicoleGptSessionEntry {\n  uuid\n  content\n  isAssistant\n  sourcesUsed\n}": types.NicoleGptSessionEntryFragmentDoc,
    "fragment SessionPayload on SessionPayload {\n  refreshToken\n  sessionToken\n}": types.SessionPayloadFragmentDoc,
    "mutation RefreshSession($token: JWT!) {\n  refreshSession(token: $token) {\n    ...SessionPayload\n  }\n}": types.RefreshSessionDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query NicoleGptSession($input: NicoleGptSessionInput!) {\n  chat: nicoleGptSession(input: $input) {\n    ...NicoleGPTSession\n  }\n}\n\nmutation NicoleGptSessionInitialize($input: NicoleGptSessionInitializeInput!) {\n  chat: nicoleGptSessionInitialize(input: $input) {\n    ...NicoleGPTSession\n  }\n}\n\nmutation NicoleGptSessionContinue($input: NicoleGptSessionContinueInput!) {\n  chat: nicoleGptSessionContinue(input: $input) {\n    ...NicoleGPTSession\n  }\n}"): (typeof documents)["query NicoleGptSession($input: NicoleGptSessionInput!) {\n  chat: nicoleGptSession(input: $input) {\n    ...NicoleGPTSession\n  }\n}\n\nmutation NicoleGptSessionInitialize($input: NicoleGptSessionInitializeInput!) {\n  chat: nicoleGptSessionInitialize(input: $input) {\n    ...NicoleGPTSession\n  }\n}\n\nmutation NicoleGptSessionContinue($input: NicoleGptSessionContinueInput!) {\n  chat: nicoleGptSessionContinue(input: $input) {\n    ...NicoleGPTSession\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment NicoleGPTSession on NicoleGptSession {\n  uuid\n  description\n  entries(input: {paging: {limit: 100, offset: 1}}) {\n    nodes {\n      ...NicoleGPTSessionEntry\n    }\n  }\n}"): (typeof documents)["fragment NicoleGPTSession on NicoleGptSession {\n  uuid\n  description\n  entries(input: {paging: {limit: 100, offset: 1}}) {\n    nodes {\n      ...NicoleGPTSessionEntry\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment NicoleGPTSessionEntry on NicoleGptSessionEntry {\n  uuid\n  content\n  isAssistant\n  sourcesUsed\n}"): (typeof documents)["fragment NicoleGPTSessionEntry on NicoleGptSessionEntry {\n  uuid\n  content\n  isAssistant\n  sourcesUsed\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment SessionPayload on SessionPayload {\n  refreshToken\n  sessionToken\n}"): (typeof documents)["fragment SessionPayload on SessionPayload {\n  refreshToken\n  sessionToken\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation RefreshSession($token: JWT!) {\n  refreshSession(token: $token) {\n    ...SessionPayload\n  }\n}"): (typeof documents)["mutation RefreshSession($token: JWT!) {\n  refreshSession(token: $token) {\n    ...SessionPayload\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;