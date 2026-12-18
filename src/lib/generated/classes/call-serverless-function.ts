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

import { _Input } from './input';
import { _Output } from './output';
import { _Export } from './export';
import { _TaskTimeout } from './task-timeout';
import { _TaskMetadata } from './task-metadata';
import { _ServerlessFunctionArguments } from './serverless-function-arguments';
import { _ObjectStorageUpload } from './object-storage-upload';
import { _TaskBase } from './task-base';
import { Specification } from '../definitions';
import { getLifecycleHooks } from '../../lifecycle-hooks';
import { validate } from '../../validation';
import { isObject } from '../../utils';

/**
 * Represents the intersection between the CallServerlessFunction class and type
 */
export type CallServerlessFunctionIntersection = CallServerlessFunction & Specification.CallServerlessFunction;

/**
 * Represents a constructor for the intersection of the CallServerlessFunction class and type
 */
export interface CallServerlessFunctionConstructor {
  new (model?: Partial<Specification.CallServerlessFunction>): CallServerlessFunctionIntersection;
}

/**
 * Represents a CallServerlessFunction with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class CallServerlessFunction extends _TaskBase {
  /**
   * Instantiates a new instance of the CallServerlessFunction class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the CallServerlessFunction.
   */
  constructor(model?: Partial<Specification.CallServerlessFunction>) {
    super(model);
    const self = this as unknown as Specification.CallServerlessFunction & object;
    if (isObject(model)) {
      self.call = 'serverless_function' as const;
      if (typeof model.input === 'object') self.input = new _Input(model.input);
      if (typeof model.output === 'object') self.output = new _Output(model.output);
      if (typeof model.export === 'object') self.export = new _Export(model.export);
      if (typeof model.timeout === 'object') self.timeout = new _TaskTimeout(model.timeout);
      if (typeof model.metadata === 'object') self.metadata = new _TaskMetadata(model.metadata);
      if (typeof model.with === 'object') self.with = new _ServerlessFunctionArguments(model.with);
      if (typeof model.toObjectStorage === 'object')
        self.toObjectStorage = new _ObjectStorageUpload(model.toObjectStorage);
    }
    getLifecycleHooks('CallServerlessFunction')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the CallServerlessFunction.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new CallServerlessFunction(this as any) as CallServerlessFunctionIntersection;
    validate('CallServerlessFunction', copy, workflow);
  }

  /**
   * Normalizes the current instance of the CallServerlessFunction.
   * Creates a copy of the CallServerlessFunction, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the CallServerlessFunction instance.
   */
  normalize(): CallServerlessFunction & Specification.CallServerlessFunction {
    const copy = new CallServerlessFunction(this as any) as CallServerlessFunctionIntersection;
    return getLifecycleHooks('CallServerlessFunction')?.normalize?.(copy) || copy;
  }
}

export const _CallServerlessFunction = CallServerlessFunction as CallServerlessFunctionConstructor;
