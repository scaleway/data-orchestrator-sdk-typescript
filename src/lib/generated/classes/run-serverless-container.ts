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

import { _ServerlessContainer } from './serverless-container';
import { ObjectHydrator } from '../../hydrator';
import { Specification } from '../definitions';
import { getLifecycleHooks } from '../../lifecycle-hooks';
import { validate } from '../../validation';
import { isObject } from '../../utils';

/**
 * Represents the intersection between the RunServerlessContainer class and type
 */
export type RunServerlessContainerIntersection = RunServerlessContainer & Specification.RunServerlessContainer;

/**
 * Represents a constructor for the intersection of the RunServerlessContainer class and type
 */
export interface RunServerlessContainerConstructor {
  new (model?: Partial<Specification.RunServerlessContainer>): RunServerlessContainerIntersection;
}

/**
 * Represents a RunServerlessContainer with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class RunServerlessContainer extends ObjectHydrator<Specification.RunServerlessContainer> {
  /**
   * Instantiates a new instance of the RunServerlessContainer class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the RunServerlessContainer.
   */
  constructor(model?: Partial<Specification.RunServerlessContainer>) {
    super(model);
    const self = this as unknown as Specification.RunServerlessContainer & object;
    if (isObject(model)) {
      if (typeof model.serverless_container === 'object')
        self.serverless_container = new _ServerlessContainer(model.serverless_container);
    }
    getLifecycleHooks('RunServerlessContainer')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the RunServerlessContainer.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new RunServerlessContainer(this as any) as RunServerlessContainerIntersection;
    validate('RunServerlessContainer', copy, workflow);
  }

  /**
   * Normalizes the current instance of the RunServerlessContainer.
   * Creates a copy of the RunServerlessContainer, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the RunServerlessContainer instance.
   */
  normalize(): RunServerlessContainer & Specification.RunServerlessContainer {
    const copy = new RunServerlessContainer(this as any) as RunServerlessContainerIntersection;
    return getLifecycleHooks('RunServerlessContainer')?.normalize?.(copy) || copy;
  }
}

export const _RunServerlessContainer = RunServerlessContainer as RunServerlessContainerConstructor;
