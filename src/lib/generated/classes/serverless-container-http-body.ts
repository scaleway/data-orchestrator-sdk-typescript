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
 * Represents the intersection between the ServerlessContainerHTTPBody class and type
 */
export type ServerlessContainerHTTPBodyIntersection = ServerlessContainerHTTPBody &
  Specification.ServerlessContainerHTTPBody;

/**
 * Represents a constructor for the intersection of the ServerlessContainerHTTPBody class and type
 */
export interface ServerlessContainerHTTPBodyConstructor {
  new (model?: Partial<Specification.ServerlessContainerHTTPBody>): ServerlessContainerHTTPBodyIntersection;
}

/**
 * Represents a ServerlessContainerHTTPBody with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ServerlessContainerHTTPBody extends ObjectHydrator<Specification.ServerlessContainerHTTPBody> {
  /**
   * Instantiates a new instance of the ServerlessContainerHTTPBody class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ServerlessContainerHTTPBody.
   */
  constructor(model?: Partial<Specification.ServerlessContainerHTTPBody>) {
    super(model);

    getLifecycleHooks('ServerlessContainerHTTPBody')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ServerlessContainerHTTPBody.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ServerlessContainerHTTPBody(this as any) as ServerlessContainerHTTPBodyIntersection;
    validate('ServerlessContainerHTTPBody', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ServerlessContainerHTTPBody.
   * Creates a copy of the ServerlessContainerHTTPBody, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ServerlessContainerHTTPBody instance.
   */
  normalize(): ServerlessContainerHTTPBody & Specification.ServerlessContainerHTTPBody {
    const copy = new ServerlessContainerHTTPBody(this as any) as ServerlessContainerHTTPBodyIntersection;
    return getLifecycleHooks('ServerlessContainerHTTPBody')?.normalize?.(copy) || copy;
  }
}

export const _ServerlessContainerHTTPBody = ServerlessContainerHTTPBody as ServerlessContainerHTTPBodyConstructor;
