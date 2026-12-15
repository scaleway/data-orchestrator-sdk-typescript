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

import { Specification } from '../definitions';
import { ArrayHydrator } from '../../hydrator';
import { getLifecycleHooks } from '../../lifecycle-hooks';
import { validate } from '../../validation';

/**
 * Represents the intersection between the Args class and type
 */
export type ArgsIntersection = Args & Specification.Args;

/**
 * Represents a constructor for the intersection of the Args class and type
 */
export interface ArgsConstructor {
  new (model?: Array<string> | number): ArgsIntersection;
}

/**
 * Represents a collection of string.
 * Inherits from ArrayHydrator to handle array-specific hydration.
 */
export class Args extends ArrayHydrator<string> {
  /**
   * Constructs a new instance of the Args class.
   *
   * @param model - Optional parameter which can be an array of objects or a number representing the array length.
   */
  constructor(model?: Array<string> | number) {
    super(model);
    if (Array.isArray(model)) {
      if (model?.length) {
        this.splice(0, this.length);
        model.forEach((item) => this.push(item));
      }
    }
    Object.setPrototypeOf(this, Object.create(Args.prototype));
    getLifecycleHooks('Args')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the Args.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new Args(this);
    validate('Args', copy, workflow);
  }

  /**
   * Normalizes the current instance of the Args.
   * Creates a copy of the Args, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the Args instance.
   */
  normalize(): Args {
    const copy = new Args(this);
    return getLifecycleHooks('Args')?.normalize?.(copy) || copy;
  }
}

export const _Args = Args as unknown as ArgsConstructor;
//export const _Args = Args; // could be exported directly, but it makes the job of building the index more straightforward as it's consistant with "object" classes
