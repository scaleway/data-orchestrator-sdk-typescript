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

import { _ObjectStorageScalewayArguments } from './object-storage-scaleway-arguments';
import { _ObjectStorageUploadMetadata } from './object-storage-upload-metadata';
import { ObjectHydrator } from '../../hydrator';
import { Specification } from '../definitions';
import { getLifecycleHooks } from '../../lifecycle-hooks';
import { validate } from '../../validation';
import { isObject } from '../../utils';

/**
 * Represents the intersection between the ObjectStorageUpload class and type
 */
export type ObjectStorageUploadIntersection = ObjectStorageUpload & Specification.ObjectStorageUpload;

/**
 * Represents a constructor for the intersection of the ObjectStorageUpload class and type
 */
export interface ObjectStorageUploadConstructor {
  new (model?: Partial<Specification.ObjectStorageUpload>): ObjectStorageUploadIntersection;
}

/**
 * Represents a ObjectStorageUpload with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ObjectStorageUpload extends ObjectHydrator<Specification.ObjectStorageUpload> {
  /**
   * Instantiates a new instance of the ObjectStorageUpload class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ObjectStorageUpload.
   */
  constructor(model?: Partial<Specification.ObjectStorageUpload>) {
    super(model);
    const self = this as unknown as Specification.ObjectStorageUpload & object;
    if (isObject(model)) {
      if (typeof model.scaleway === 'object') self.scaleway = new _ObjectStorageScalewayArguments(model.scaleway);
      if (typeof model.metadata === 'object') self.metadata = new _ObjectStorageUploadMetadata(model.metadata);
    }
    getLifecycleHooks('ObjectStorageUpload')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ObjectStorageUpload.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ObjectStorageUpload(this as any) as ObjectStorageUploadIntersection;
    validate('ObjectStorageUpload', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ObjectStorageUpload.
   * Creates a copy of the ObjectStorageUpload, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ObjectStorageUpload instance.
   */
  normalize(): ObjectStorageUpload & Specification.ObjectStorageUpload {
    const copy = new ObjectStorageUpload(this as any) as ObjectStorageUploadIntersection;
    return getLifecycleHooks('ObjectStorageUpload')?.normalize?.(copy) || copy;
  }
}

export const _ObjectStorageUpload = ObjectStorageUpload as ObjectStorageUploadConstructor;
