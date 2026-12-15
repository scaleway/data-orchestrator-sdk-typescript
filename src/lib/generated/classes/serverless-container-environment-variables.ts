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
 * Represents the intersection between the ServerlessContainerEnvironmentVariables class and type
 */
export type ServerlessContainerEnvironmentVariablesIntersection = ServerlessContainerEnvironmentVariables &
  Specification.ServerlessContainerEnvironmentVariables;

/**
 * Represents a constructor for the intersection of the ServerlessContainerEnvironmentVariables class and type
 */
export interface ServerlessContainerEnvironmentVariablesConstructor {
  new (
    model?: Partial<Specification.ServerlessContainerEnvironmentVariables>,
  ): ServerlessContainerEnvironmentVariablesIntersection;
}

/**
 * Represents a ServerlessContainerEnvironmentVariables with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ServerlessContainerEnvironmentVariables extends ObjectHydrator<Specification.ServerlessContainerEnvironmentVariables> {
  /**
   * Instantiates a new instance of the ServerlessContainerEnvironmentVariables class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ServerlessContainerEnvironmentVariables.
   */
  constructor(model?: Partial<Specification.ServerlessContainerEnvironmentVariables>) {
    super(model);

    getLifecycleHooks('ServerlessContainerEnvironmentVariables')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ServerlessContainerEnvironmentVariables.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ServerlessContainerEnvironmentVariables(
      this as any,
    ) as ServerlessContainerEnvironmentVariablesIntersection;
    validate('ServerlessContainerEnvironmentVariables', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ServerlessContainerEnvironmentVariables.
   * Creates a copy of the ServerlessContainerEnvironmentVariables, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ServerlessContainerEnvironmentVariables instance.
   */
  normalize(): ServerlessContainerEnvironmentVariables & Specification.ServerlessContainerEnvironmentVariables {
    const copy = new ServerlessContainerEnvironmentVariables(
      this as any,
    ) as ServerlessContainerEnvironmentVariablesIntersection;
    return getLifecycleHooks('ServerlessContainerEnvironmentVariables')?.normalize?.(copy) || copy;
  }
}

export const _ServerlessContainerEnvironmentVariables =
  ServerlessContainerEnvironmentVariables as ServerlessContainerEnvironmentVariablesConstructor;
