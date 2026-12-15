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

import { _Metadata } from './metadata';
import { ObjectHydrator } from '../../hydrator';
import { Specification } from '../definitions';
import { getLifecycleHooks } from '../../lifecycle-hooks';
import { validate } from '../../validation';
import { isObject } from '../../utils';

/**
 * Represents the intersection between the ObjectStoragePutObjectArguments class and type
 */
export type ObjectStoragePutObjectArgumentsIntersection = ObjectStoragePutObjectArguments &
  Specification.ObjectStoragePutObjectArguments;

/**
 * Represents a constructor for the intersection of the ObjectStoragePutObjectArguments class and type
 */
export interface ObjectStoragePutObjectArgumentsConstructor {
  new (model?: Partial<Specification.ObjectStoragePutObjectArguments>): ObjectStoragePutObjectArgumentsIntersection;
}

/**
 * Represents a ObjectStoragePutObjectArguments with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ObjectStoragePutObjectArguments extends ObjectHydrator<Specification.ObjectStoragePutObjectArguments> {
  /**
   * Instantiates a new instance of the ObjectStoragePutObjectArguments class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ObjectStoragePutObjectArguments.
   */
  constructor(model?: Partial<Specification.ObjectStoragePutObjectArguments>) {
    super(model);
    const self = this as unknown as Specification.ObjectStoragePutObjectArguments & object;
    if (isObject(model)) {
      if (typeof model.metadata === 'object') self.metadata = new _Metadata(model.metadata);
    }
    getLifecycleHooks('ObjectStoragePutObjectArguments')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ObjectStoragePutObjectArguments.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ObjectStoragePutObjectArguments(this as any) as ObjectStoragePutObjectArgumentsIntersection;
    validate('ObjectStoragePutObjectArguments', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ObjectStoragePutObjectArguments.
   * Creates a copy of the ObjectStoragePutObjectArguments, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ObjectStoragePutObjectArguments instance.
   */
  normalize(): ObjectStoragePutObjectArguments & Specification.ObjectStoragePutObjectArguments {
    const copy = new ObjectStoragePutObjectArguments(this as any) as ObjectStoragePutObjectArgumentsIntersection;
    return getLifecycleHooks('ObjectStoragePutObjectArguments')?.normalize?.(copy) || copy;
  }
}

export const _ObjectStoragePutObjectArguments =
  ObjectStoragePutObjectArguments as ObjectStoragePutObjectArgumentsConstructor;
