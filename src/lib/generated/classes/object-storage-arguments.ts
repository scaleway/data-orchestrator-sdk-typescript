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

import { _ObjectStorageGetObjectArguments } from './object-storage-get-object-arguments';
import { _ObjectStoragePutObjectArguments } from './object-storage-put-object-arguments';
import { _ObjectStorageListObjectV2Arguments } from './object-storage-list-object-v2-arguments';
import { _ObjectStorageDeleteObjectArguments } from './object-storage-delete-object-arguments';
import { ObjectHydrator } from '../../hydrator';
import { Specification } from '../definitions';
import { getLifecycleHooks } from '../../lifecycle-hooks';
import { validate } from '../../validation';
import { isObject } from '../../utils';

/**
 * Represents the intersection between the ObjectStorageArguments class and type
 */
export type ObjectStorageArgumentsIntersection = ObjectStorageArguments & Specification.ObjectStorageArguments;

/**
 * Represents a constructor for the intersection of the ObjectStorageArguments class and type
 */
export interface ObjectStorageArgumentsConstructor {
  new (model?: Partial<Specification.ObjectStorageArguments>): ObjectStorageArgumentsIntersection;
}

/**
 * Represents a ObjectStorageArguments with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ObjectStorageArguments extends ObjectHydrator<Specification.ObjectStorageArguments> {
  /**
   * Instantiates a new instance of the ObjectStorageArguments class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ObjectStorageArguments.
   */
  constructor(model?: Partial<Specification.ObjectStorageArguments>) {
    super(model);
    const self = this as unknown as Specification.ObjectStorageArguments & object;
    if (isObject(model)) {
      if (
        typeof (model as { [k: string]: unknown; getObject: Specification.ObjectStorageGetObjectArguments })
          .getObject === 'object'
      )
        (self as { [k: string]: unknown; getObject: Specification.ObjectStorageGetObjectArguments }).getObject =
          new _ObjectStorageGetObjectArguments(
            (model as { [k: string]: unknown; getObject: Specification.ObjectStorageGetObjectArguments })
              .getObject as Specification.ObjectStorageGetObjectArguments,
          );
      if (
        typeof (model as { [k: string]: unknown; putObject: Specification.ObjectStoragePutObjectArguments })
          .putObject === 'object'
      )
        (self as { [k: string]: unknown; putObject: Specification.ObjectStoragePutObjectArguments }).putObject =
          new _ObjectStoragePutObjectArguments(
            (model as { [k: string]: unknown; putObject: Specification.ObjectStoragePutObjectArguments })
              .putObject as Specification.ObjectStoragePutObjectArguments,
          );
      if (
        typeof (model as { [k: string]: unknown; listObjectV2: Specification.ObjectStorageListObjectV2Arguments })
          .listObjectV2 === 'object'
      )
        (
          self as { [k: string]: unknown; listObjectV2: Specification.ObjectStorageListObjectV2Arguments }
        ).listObjectV2 = new _ObjectStorageListObjectV2Arguments(
          (model as { [k: string]: unknown; listObjectV2: Specification.ObjectStorageListObjectV2Arguments })
            .listObjectV2 as Specification.ObjectStorageListObjectV2Arguments,
        );
      if (
        typeof (model as { [k: string]: unknown; deleteObject: Specification.ObjectStorageDeleteObjectArguments })
          .deleteObject === 'object'
      )
        (
          self as { [k: string]: unknown; deleteObject: Specification.ObjectStorageDeleteObjectArguments }
        ).deleteObject = new _ObjectStorageDeleteObjectArguments(
          (model as { [k: string]: unknown; deleteObject: Specification.ObjectStorageDeleteObjectArguments })
            .deleteObject as Specification.ObjectStorageDeleteObjectArguments,
        );
    }
    getLifecycleHooks('ObjectStorageArguments')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ObjectStorageArguments.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ObjectStorageArguments(this as any) as ObjectStorageArgumentsIntersection;
    validate('ObjectStorageArguments', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ObjectStorageArguments.
   * Creates a copy of the ObjectStorageArguments, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ObjectStorageArguments instance.
   */
  normalize(): ObjectStorageArguments & Specification.ObjectStorageArguments {
    const copy = new ObjectStorageArguments(this as any) as ObjectStorageArgumentsIntersection;
    return getLifecycleHooks('ObjectStorageArguments')?.normalize?.(copy) || copy;
  }
}

export const _ObjectStorageArguments = ObjectStorageArguments as ObjectStorageArgumentsConstructor;
