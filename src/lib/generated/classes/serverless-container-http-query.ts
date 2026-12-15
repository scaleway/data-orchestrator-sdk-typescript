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
 * Represents the intersection between the ServerlessContainerHTTPQuery class and type
 */
export type ServerlessContainerHTTPQueryIntersection = ServerlessContainerHTTPQuery &
  Specification.ServerlessContainerHTTPQuery;

/**
 * Represents a constructor for the intersection of the ServerlessContainerHTTPQuery class and type
 */
export interface ServerlessContainerHTTPQueryConstructor {
  new (model?: Partial<Specification.ServerlessContainerHTTPQuery>): ServerlessContainerHTTPQueryIntersection;
}

/**
 * Represents a ServerlessContainerHTTPQuery with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ServerlessContainerHTTPQuery extends ObjectHydrator<Specification.ServerlessContainerHTTPQuery> {
  /**
   * Instantiates a new instance of the ServerlessContainerHTTPQuery class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ServerlessContainerHTTPQuery.
   */
  constructor(model?: Partial<Specification.ServerlessContainerHTTPQuery>) {
    super(model);

    getLifecycleHooks('ServerlessContainerHTTPQuery')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ServerlessContainerHTTPQuery.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ServerlessContainerHTTPQuery(this as any) as ServerlessContainerHTTPQueryIntersection;
    validate('ServerlessContainerHTTPQuery', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ServerlessContainerHTTPQuery.
   * Creates a copy of the ServerlessContainerHTTPQuery, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ServerlessContainerHTTPQuery instance.
   */
  normalize(): ServerlessContainerHTTPQuery & Specification.ServerlessContainerHTTPQuery {
    const copy = new ServerlessContainerHTTPQuery(this as any) as ServerlessContainerHTTPQueryIntersection;
    return getLifecycleHooks('ServerlessContainerHTTPQuery')?.normalize?.(copy) || copy;
  }
}

export const _ServerlessContainerHTTPQuery = ServerlessContainerHTTPQuery as ServerlessContainerHTTPQueryConstructor;
