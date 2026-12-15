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
 * Represents the intersection between the ServerlessContainerIgnoreDeployErrors class and type
 */
export type ServerlessContainerIgnoreDeployErrorsIntersection = ServerlessContainerIgnoreDeployErrors &
  Specification.ServerlessContainerIgnoreDeployErrors;

/**
 * Represents a constructor for the intersection of the ServerlessContainerIgnoreDeployErrors class and type
 */
export interface ServerlessContainerIgnoreDeployErrorsConstructor {
  new (
    model?: Partial<Specification.ServerlessContainerIgnoreDeployErrors>,
  ): ServerlessContainerIgnoreDeployErrorsIntersection;
}

/**
 * Represents a ServerlessContainerIgnoreDeployErrors with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ServerlessContainerIgnoreDeployErrors extends ObjectHydrator<Specification.ServerlessContainerIgnoreDeployErrors> {
  /**
   * Instantiates a new instance of the ServerlessContainerIgnoreDeployErrors class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ServerlessContainerIgnoreDeployErrors.
   */
  constructor(model?: Partial<Specification.ServerlessContainerIgnoreDeployErrors>) {
    super(model);

    getLifecycleHooks('ServerlessContainerIgnoreDeployErrors')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ServerlessContainerIgnoreDeployErrors.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ServerlessContainerIgnoreDeployErrors(
      this as any,
    ) as ServerlessContainerIgnoreDeployErrorsIntersection;
    validate('ServerlessContainerIgnoreDeployErrors', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ServerlessContainerIgnoreDeployErrors.
   * Creates a copy of the ServerlessContainerIgnoreDeployErrors, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ServerlessContainerIgnoreDeployErrors instance.
   */
  normalize(): ServerlessContainerIgnoreDeployErrors & Specification.ServerlessContainerIgnoreDeployErrors {
    const copy = new ServerlessContainerIgnoreDeployErrors(
      this as any,
    ) as ServerlessContainerIgnoreDeployErrorsIntersection;
    return getLifecycleHooks('ServerlessContainerIgnoreDeployErrors')?.normalize?.(copy) || copy;
  }
}

export const _ServerlessContainerIgnoreDeployErrors =
  ServerlessContainerIgnoreDeployErrors as ServerlessContainerIgnoreDeployErrorsConstructor;
