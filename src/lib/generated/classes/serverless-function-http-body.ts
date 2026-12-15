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
 * Represents the intersection between the ServerlessFunctionHTTPBody class and type
 */
export type ServerlessFunctionHTTPBodyIntersection = ServerlessFunctionHTTPBody &
  Specification.ServerlessFunctionHTTPBody;

/**
 * Represents a constructor for the intersection of the ServerlessFunctionHTTPBody class and type
 */
export interface ServerlessFunctionHTTPBodyConstructor {
  new (model?: Partial<Specification.ServerlessFunctionHTTPBody>): ServerlessFunctionHTTPBodyIntersection;
}

/**
 * Represents a ServerlessFunctionHTTPBody with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ServerlessFunctionHTTPBody extends ObjectHydrator<Specification.ServerlessFunctionHTTPBody> {
  /**
   * Instantiates a new instance of the ServerlessFunctionHTTPBody class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ServerlessFunctionHTTPBody.
   */
  constructor(model?: Partial<Specification.ServerlessFunctionHTTPBody>) {
    super(model);

    getLifecycleHooks('ServerlessFunctionHTTPBody')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ServerlessFunctionHTTPBody.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ServerlessFunctionHTTPBody(this as any) as ServerlessFunctionHTTPBodyIntersection;
    validate('ServerlessFunctionHTTPBody', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ServerlessFunctionHTTPBody.
   * Creates a copy of the ServerlessFunctionHTTPBody, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ServerlessFunctionHTTPBody instance.
   */
  normalize(): ServerlessFunctionHTTPBody & Specification.ServerlessFunctionHTTPBody {
    const copy = new ServerlessFunctionHTTPBody(this as any) as ServerlessFunctionHTTPBodyIntersection;
    return getLifecycleHooks('ServerlessFunctionHTTPBody')?.normalize?.(copy) || copy;
  }
}

export const _ServerlessFunctionHTTPBody = ServerlessFunctionHTTPBody as ServerlessFunctionHTTPBodyConstructor;
