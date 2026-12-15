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
 * Represents the intersection between the ObjectStorageScalewayArguments class and type
 */
export type ObjectStorageScalewayArgumentsIntersection = ObjectStorageScalewayArguments &
  Specification.ObjectStorageScalewayArguments;

/**
 * Represents a constructor for the intersection of the ObjectStorageScalewayArguments class and type
 */
export interface ObjectStorageScalewayArgumentsConstructor {
  new (model?: Partial<Specification.ObjectStorageScalewayArguments>): ObjectStorageScalewayArgumentsIntersection;
}

/**
 * Represents a ObjectStorageScalewayArguments with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ObjectStorageScalewayArguments extends ObjectHydrator<Specification.ObjectStorageScalewayArguments> {
  /**
   * Instantiates a new instance of the ObjectStorageScalewayArguments class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ObjectStorageScalewayArguments.
   */
  constructor(model?: Partial<Specification.ObjectStorageScalewayArguments>) {
    super(model);

    getLifecycleHooks('ObjectStorageScalewayArguments')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ObjectStorageScalewayArguments.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ObjectStorageScalewayArguments(this as any) as ObjectStorageScalewayArgumentsIntersection;
    validate('ObjectStorageScalewayArguments', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ObjectStorageScalewayArguments.
   * Creates a copy of the ObjectStorageScalewayArguments, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ObjectStorageScalewayArguments instance.
   */
  normalize(): ObjectStorageScalewayArguments & Specification.ObjectStorageScalewayArguments {
    const copy = new ObjectStorageScalewayArguments(this as any) as ObjectStorageScalewayArgumentsIntersection;
    return getLifecycleHooks('ObjectStorageScalewayArguments')?.normalize?.(copy) || copy;
  }
}

export const _ObjectStorageScalewayArguments =
  ObjectStorageScalewayArguments as ObjectStorageScalewayArgumentsConstructor;
