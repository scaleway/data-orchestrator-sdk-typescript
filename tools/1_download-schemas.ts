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
import $RefParser from '@apidevtools/json-schema-ref-parser';
import { existsSync, promises as fsPromises } from 'fs';
import * as path from 'path';
import { URL } from 'url';
import {
  schemaDir,
  reset,
  jsonSchemaUrl,
  yamlSchemaUrl,
  localSchemaArg,
  useRemoteSchema,
  vendoredSchemaFile,
} from './utils';
import * as yaml from 'js-yaml';
import { schemaVersion } from '../package.json';

const { writeFile, mkdir, readFile, copyFile } = fsPromises;

const normalizeSchemaId = (schema: unknown, schemaUrl: string): unknown => {
  if (!schema || Array.isArray(schema) || typeof schema !== 'object') {
    return schema;
  }

  return {
    ...schema,
    $id: schemaUrl,
  };
};

/**
 * Sets the `$id` of a locally loaded schema to its JSON counterpart, so that the runtime
 * `workflow.json` and the generated validation pointers share the same schema identifier.
 * @param schema The schema loaded from the local YAML file
 * @returns The schema with a `$id` pointing to `workflow.json`
 */
const normalizeLocalJsonSchemaId = (schema: Record<string, unknown>): Record<string, unknown> => {
  const currentId = typeof schema['$id'] === 'string' ? schema['$id'] : undefined;
  const jsonId = currentId
    ? currentId.replace(/workflow\.yaml$/, 'workflow.json')
    : `https://open-workflow-specification.org/schemas/${schemaVersion}/workflow.json`;
  return {
    ...schema,
    $id: jsonId,
  };
};

/**
 * Copies the given local schema to disk and generates its JSON counterpart
 * @param schemaFile {string} The local schema file to use
 * @returns {void}
 */
const loadLocal = async (schemaFile: string): Promise<void> => {
  if (!existsSync(schemaFile)) {
    throw new Error(
      `Local schema file not found: ${schemaFile}. Provide one with --schema, or download the upstream schema with --url.`,
    );
  }
  const schema = yaml.load(await readFile(schemaFile, { encoding: 'utf-8' }));
  if (!schema || Array.isArray(schema) || typeof schema !== 'object') {
    throw new Error(`Local schema file does not contain a schema object: ${schemaFile}`);
  }
  await copyFile(schemaFile, path.resolve(schemaDir, 'workflow.yaml'));
  await writeFile(
    path.resolve(schemaDir, 'workflow.json'),
    JSON.stringify(normalizeLocalJsonSchemaId(schema as Record<string, unknown>), null, 2),
  );
};

/**
 * Downloads the given schema (and referenced sub-schema) and save them to disk
 * @param schemaUrl {string} The URL to download the schema from
 * @param destDir {string} The destination path to save the schema to
 * @returns {void}
 */
const download = async (schemaUrl: URL, destDir: string): Promise<void> => {
  try {
    const fileName = path.basename(schemaUrl.pathname);
    const isJson = fileName.endsWith('.json');
    const urlBase = schemaUrl.href.replace(fileName, '');
    const $refParser = new $RefParser();
    await $refParser.resolve(schemaUrl.href);
    const externalSchemas = $refParser.$refs
      .paths()
      .filter((p, index, arr) => arr.indexOf(p) === index && p !== schemaUrl.href);
    const rootSchema = isJson ? normalizeSchemaId($refParser.schema, schemaUrl.href) : $refParser.schema;
    await writeFile(
      path.resolve(destDir, fileName),
      isJson ? JSON.stringify(rootSchema, null, 2) : yaml.dump(rootSchema),
    );
    externalSchemas.forEach(async (externalSchemaUrl: string) => {
      const externalSchema = $refParser.$refs.get(externalSchemaUrl);
      if (externalSchema) {
        const externalSchemaFileName = externalSchemaUrl.replace(urlBase, '');
        const normalizedExternalSchema = isJson ? normalizeSchemaId(externalSchema, externalSchemaUrl) : externalSchema;
        await mkdir(path.resolve(destDir, path.dirname(externalSchemaFileName)), { recursive: true });
        await writeFile(
          path.resolve(destDir, externalSchemaFileName),
          isJson ? JSON.stringify(normalizedExternalSchema, null, 2) : yaml.dump(normalizedExternalSchema),
        );
      }
    });
    return Promise.resolve();
  } catch (ex) {
    return Promise.reject(ex);
  }
};

/**
 * The local schema to use, if any. Precedence:
 * 1. `--schema <path>` (explicit local schema)
 * 2. The vendored `schema/workflow.yaml` (unless `--url` is provided)
 */
const localSchemaFile: string | undefined = localSchemaArg ?? (useRemoteSchema ? undefined : vendoredSchemaFile);

reset(schemaDir)
  .then(() =>
    localSchemaFile
      ? loadLocal(localSchemaFile)
      : download(yamlSchemaUrl, schemaDir).then(() => download(jsonSchemaUrl, schemaDir)),
  )
  .then(console.log.bind(console))
  .catch(console.error.bind(console));
