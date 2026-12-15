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
 * Represents the intersection between the ServerlessContainerIgnoreDeleteErrors class and type
 */
export type ServerlessContainerIgnoreDeleteErrorsIntersection = ServerlessContainerIgnoreDeleteErrors &
  Specification.ServerlessContainerIgnoreDeleteErrors;

/**
 * Represents a constructor for the intersection of the ServerlessContainerIgnoreDeleteErrors class and type
 */
export interface ServerlessContainerIgnoreDeleteErrorsConstructor {
  new (
    model?: Partial<Specification.ServerlessContainerIgnoreDeleteErrors>,
  ): ServerlessContainerIgnoreDeleteErrorsIntersection;
}

/**
 * Represents a ServerlessContainerIgnoreDeleteErrors with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ServerlessContainerIgnoreDeleteErrors extends ObjectHydrator<Specification.ServerlessContainerIgnoreDeleteErrors> {
  /**
   * Instantiates a new instance of the ServerlessContainerIgnoreDeleteErrors class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ServerlessContainerIgnoreDeleteErrors.
   */
  constructor(model?: Partial<Specification.ServerlessContainerIgnoreDeleteErrors>) {
    super(model);

    getLifecycleHooks('ServerlessContainerIgnoreDeleteErrors')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ServerlessContainerIgnoreDeleteErrors.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ServerlessContainerIgnoreDeleteErrors(
      this as any,
    ) as ServerlessContainerIgnoreDeleteErrorsIntersection;
    validate('ServerlessContainerIgnoreDeleteErrors', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ServerlessContainerIgnoreDeleteErrors.
   * Creates a copy of the ServerlessContainerIgnoreDeleteErrors, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ServerlessContainerIgnoreDeleteErrors instance.
   */
  normalize(): ServerlessContainerIgnoreDeleteErrors & Specification.ServerlessContainerIgnoreDeleteErrors {
    const copy = new ServerlessContainerIgnoreDeleteErrors(
      this as any,
    ) as ServerlessContainerIgnoreDeleteErrorsIntersection;
    return getLifecycleHooks('ServerlessContainerIgnoreDeleteErrors')?.normalize?.(copy) || copy;
  }
}

export const _ServerlessContainerIgnoreDeleteErrors =
  ServerlessContainerIgnoreDeleteErrors as ServerlessContainerIgnoreDeleteErrorsConstructor;
