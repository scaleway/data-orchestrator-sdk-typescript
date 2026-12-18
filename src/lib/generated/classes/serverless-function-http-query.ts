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

import { ObjectHydrator } from '../../hydrator';
import { Specification } from '../definitions';
import { getLifecycleHooks } from '../../lifecycle-hooks';
import { validate } from '../../validation';

/**
 * Represents the intersection between the ServerlessFunctionHTTPQuery class and type
 */
export type ServerlessFunctionHTTPQueryIntersection = ServerlessFunctionHTTPQuery &
  Specification.ServerlessFunctionHTTPQuery;

/**
 * Represents a constructor for the intersection of the ServerlessFunctionHTTPQuery class and type
 */
export interface ServerlessFunctionHTTPQueryConstructor {
  new (model?: Partial<Specification.ServerlessFunctionHTTPQuery>): ServerlessFunctionHTTPQueryIntersection;
}

/**
 * Represents a ServerlessFunctionHTTPQuery with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ServerlessFunctionHTTPQuery extends ObjectHydrator<Specification.ServerlessFunctionHTTPQuery> {
  /**
   * Instantiates a new instance of the ServerlessFunctionHTTPQuery class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ServerlessFunctionHTTPQuery.
   */
  constructor(model?: Partial<Specification.ServerlessFunctionHTTPQuery>) {
    super(model);

    getLifecycleHooks('ServerlessFunctionHTTPQuery')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ServerlessFunctionHTTPQuery.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ServerlessFunctionHTTPQuery(this as any) as ServerlessFunctionHTTPQueryIntersection;
    validate('ServerlessFunctionHTTPQuery', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ServerlessFunctionHTTPQuery.
   * Creates a copy of the ServerlessFunctionHTTPQuery, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ServerlessFunctionHTTPQuery instance.
   */
  normalize(): ServerlessFunctionHTTPQuery & Specification.ServerlessFunctionHTTPQuery {
    const copy = new ServerlessFunctionHTTPQuery(this as any) as ServerlessFunctionHTTPQueryIntersection;
    return getLifecycleHooks('ServerlessFunctionHTTPQuery')?.normalize?.(copy) || copy;
  }
}

export const _ServerlessFunctionHTTPQuery = ServerlessFunctionHTTPQuery as ServerlessFunctionHTTPQueryConstructor;
