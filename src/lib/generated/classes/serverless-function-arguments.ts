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

import { _ServerlessFunctionHTTPBody } from './serverless-function-http-body';
import { ObjectHydrator } from '../../hydrator';
import { Specification } from '../definitions';
import { getLifecycleHooks } from '../../lifecycle-hooks';
import { validate } from '../../validation';
import { isObject } from '../../utils';

/**
 * Represents the intersection between the ServerlessFunctionArguments class and type
 */
export type ServerlessFunctionArgumentsIntersection = ServerlessFunctionArguments &
  Specification.ServerlessFunctionArguments;

/**
 * Represents a constructor for the intersection of the ServerlessFunctionArguments class and type
 */
export interface ServerlessFunctionArgumentsConstructor {
  new (model?: Partial<Specification.ServerlessFunctionArguments>): ServerlessFunctionArgumentsIntersection;
}

/**
 * Represents a ServerlessFunctionArguments with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ServerlessFunctionArguments extends ObjectHydrator<Specification.ServerlessFunctionArguments> {
  /**
   * Instantiates a new instance of the ServerlessFunctionArguments class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ServerlessFunctionArguments.
   */
  constructor(model?: Partial<Specification.ServerlessFunctionArguments>) {
    super(model);
    const self = this as unknown as Specification.ServerlessFunctionArguments & object;
    if (isObject(model)) {
      if (typeof model.body === 'object') self.body = new _ServerlessFunctionHTTPBody(model.body);
    }
    getLifecycleHooks('ServerlessFunctionArguments')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ServerlessFunctionArguments.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ServerlessFunctionArguments(this as any) as ServerlessFunctionArgumentsIntersection;
    validate('ServerlessFunctionArguments', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ServerlessFunctionArguments.
   * Creates a copy of the ServerlessFunctionArguments, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ServerlessFunctionArguments instance.
   */
  normalize(): ServerlessFunctionArguments & Specification.ServerlessFunctionArguments {
    const copy = new ServerlessFunctionArguments(this as any) as ServerlessFunctionArgumentsIntersection;
    return getLifecycleHooks('ServerlessFunctionArguments')?.normalize?.(copy) || copy;
  }
}

export const _ServerlessFunctionArguments = ServerlessFunctionArguments as ServerlessFunctionArgumentsConstructor;
