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
 * Represents the intersection between the ObjectStorageUploadMetadata class and type
 */
export type ObjectStorageUploadMetadataIntersection = ObjectStorageUploadMetadata &
  Specification.ObjectStorageUploadMetadata;

/**
 * Represents a constructor for the intersection of the ObjectStorageUploadMetadata class and type
 */
export interface ObjectStorageUploadMetadataConstructor {
  new (model?: Partial<Specification.ObjectStorageUploadMetadata>): ObjectStorageUploadMetadataIntersection;
}

/**
 * Represents a ObjectStorageUploadMetadata with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ObjectStorageUploadMetadata extends ObjectHydrator<Specification.ObjectStorageUploadMetadata> {
  /**
   * Instantiates a new instance of the ObjectStorageUploadMetadata class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ObjectStorageUploadMetadata.
   */
  constructor(model?: Partial<Specification.ObjectStorageUploadMetadata>) {
    super(model);

    getLifecycleHooks('ObjectStorageUploadMetadata')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ObjectStorageUploadMetadata.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ObjectStorageUploadMetadata(this as any) as ObjectStorageUploadMetadataIntersection;
    validate('ObjectStorageUploadMetadata', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ObjectStorageUploadMetadata.
   * Creates a copy of the ObjectStorageUploadMetadata, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ObjectStorageUploadMetadata instance.
   */
  normalize(): ObjectStorageUploadMetadata & Specification.ObjectStorageUploadMetadata {
    const copy = new ObjectStorageUploadMetadata(this as any) as ObjectStorageUploadMetadataIntersection;
    return getLifecycleHooks('ObjectStorageUploadMetadata')?.normalize?.(copy) || copy;
  }
}

export const _ObjectStorageUploadMetadata = ObjectStorageUploadMetadata as ObjectStorageUploadMetadataConstructor;
