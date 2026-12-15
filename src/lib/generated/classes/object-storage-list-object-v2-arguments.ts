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
 * Represents the intersection between the ObjectStorageListObjectV2Arguments class and type
 */
export type ObjectStorageListObjectV2ArgumentsIntersection = ObjectStorageListObjectV2Arguments &
  Specification.ObjectStorageListObjectV2Arguments;

/**
 * Represents a constructor for the intersection of the ObjectStorageListObjectV2Arguments class and type
 */
export interface ObjectStorageListObjectV2ArgumentsConstructor {
  new (
    model?: Partial<Specification.ObjectStorageListObjectV2Arguments>,
  ): ObjectStorageListObjectV2ArgumentsIntersection;
}

/**
 * Represents a ObjectStorageListObjectV2Arguments with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ObjectStorageListObjectV2Arguments extends ObjectHydrator<Specification.ObjectStorageListObjectV2Arguments> {
  /**
   * Instantiates a new instance of the ObjectStorageListObjectV2Arguments class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ObjectStorageListObjectV2Arguments.
   */
  constructor(model?: Partial<Specification.ObjectStorageListObjectV2Arguments>) {
    super(model);

    getLifecycleHooks('ObjectStorageListObjectV2Arguments')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ObjectStorageListObjectV2Arguments.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ObjectStorageListObjectV2Arguments(this as any) as ObjectStorageListObjectV2ArgumentsIntersection;
    validate('ObjectStorageListObjectV2Arguments', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ObjectStorageListObjectV2Arguments.
   * Creates a copy of the ObjectStorageListObjectV2Arguments, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ObjectStorageListObjectV2Arguments instance.
   */
  normalize(): ObjectStorageListObjectV2Arguments & Specification.ObjectStorageListObjectV2Arguments {
    const copy = new ObjectStorageListObjectV2Arguments(this as any) as ObjectStorageListObjectV2ArgumentsIntersection;
    return getLifecycleHooks('ObjectStorageListObjectV2Arguments')?.normalize?.(copy) || copy;
  }
}

export const _ObjectStorageListObjectV2Arguments =
  ObjectStorageListObjectV2Arguments as ObjectStorageListObjectV2ArgumentsConstructor;
