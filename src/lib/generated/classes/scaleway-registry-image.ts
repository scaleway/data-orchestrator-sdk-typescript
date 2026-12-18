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
 * Represents the intersection between the ScalewayRegistryImage class and type
 */
export type ScalewayRegistryImageIntersection = ScalewayRegistryImage & Specification.ScalewayRegistryImage;

/**
 * Represents a constructor for the intersection of the ScalewayRegistryImage class and type
 */
export interface ScalewayRegistryImageConstructor {
  new (model?: Partial<Specification.ScalewayRegistryImage>): ScalewayRegistryImageIntersection;
}

/**
 * Represents a ScalewayRegistryImage with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ScalewayRegistryImage extends ObjectHydrator<Specification.ScalewayRegistryImage> {
  /**
   * Instantiates a new instance of the ScalewayRegistryImage class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ScalewayRegistryImage.
   */
  constructor(model?: Partial<Specification.ScalewayRegistryImage>) {
    super(model);

    getLifecycleHooks('ScalewayRegistryImage')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ScalewayRegistryImage.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ScalewayRegistryImage(this as any) as ScalewayRegistryImageIntersection;
    validate('ScalewayRegistryImage', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ScalewayRegistryImage.
   * Creates a copy of the ScalewayRegistryImage, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ScalewayRegistryImage instance.
   */
  normalize(): ScalewayRegistryImage & Specification.ScalewayRegistryImage {
    const copy = new ScalewayRegistryImage(this as any) as ScalewayRegistryImageIntersection;
    return getLifecycleHooks('ScalewayRegistryImage')?.normalize?.(copy) || copy;
  }
}

export const _ScalewayRegistryImage = ScalewayRegistryImage as ScalewayRegistryImageConstructor;
