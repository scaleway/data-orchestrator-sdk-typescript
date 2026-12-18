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

import { _ServerlessContainerIgnoreErrors } from './serverless-container-ignore-errors';
import { _ScalewayRegistryImage } from './scaleway-registry-image';
import { _ServerlessContainerEnvironmentVariables } from './serverless-container-environment-variables';
import { _ServerlessContainerSecretEnvironmentVariables } from './serverless-container-secret-environment-variables';
import { _ServerlessContainerScalingOption } from './serverless-container-scaling-option';
import { _ServerlessContainerProbe } from './serverless-container-probe';
import { ObjectHydrator } from '../../hydrator';
import { Specification } from '../definitions';
import { getLifecycleHooks } from '../../lifecycle-hooks';
import { validate } from '../../validation';
import { isObject } from '../../utils';

/**
 * Represents the intersection between the ServerlessContainer class and type
 */
export type ServerlessContainerIntersection = ServerlessContainer & Specification.ServerlessContainer;

/**
 * Represents a constructor for the intersection of the ServerlessContainer class and type
 */
export interface ServerlessContainerConstructor {
  new (model?: Partial<Specification.ServerlessContainer>): ServerlessContainerIntersection;
}

/**
 * Represents a ServerlessContainer with methods for validation and normalization.
 * Inherits from ObjectHydrator which provides functionality for hydrating the state based on a model.
 */
export class ServerlessContainer extends ObjectHydrator<Specification.ServerlessContainer> {
  /**
   * Instantiates a new instance of the ServerlessContainer class.
   * Initializes properties based on the provided model if it is an object.
   *
   * @param model - Optional partial model object to initialize the ServerlessContainer.
   */
  constructor(model?: Partial<Specification.ServerlessContainer>) {
    super(model);
    const self = this as unknown as Specification.ServerlessContainer & object;
    if (isObject(model)) {
      if (typeof model.ignoreErrors === 'object')
        self.ignoreErrors = new _ServerlessContainerIgnoreErrors(model.ignoreErrors);
      if (typeof model.scalewayRegistryImage === 'object')
        self.scalewayRegistryImage = new _ScalewayRegistryImage(model.scalewayRegistryImage);
      if (typeof model.environmentVariables === 'object')
        self.environmentVariables = new _ServerlessContainerEnvironmentVariables(model.environmentVariables);
      if (typeof model.secretEnvironmentVariables === 'object')
        self.secretEnvironmentVariables = new _ServerlessContainerSecretEnvironmentVariables(
          model.secretEnvironmentVariables,
        );
      if (typeof model.scalingOption === 'object')
        self.scalingOption = new _ServerlessContainerScalingOption(model.scalingOption);
      if (typeof model.livenessProbe === 'object')
        self.livenessProbe = new _ServerlessContainerProbe(model.livenessProbe);
      if (typeof model.startupProbe === 'object') self.startupProbe = new _ServerlessContainerProbe(model.startupProbe);
    }
    getLifecycleHooks('ServerlessContainer')?.constructor?.(this);
  }

  /**
   * Validates the current instance of the ServerlessContainer.
   * Throws if invalid.
   */
  validate(workflow?: Partial<Specification.Workflow>) {
    const copy = new ServerlessContainer(this as any) as ServerlessContainerIntersection;
    validate('ServerlessContainer', copy, workflow);
  }

  /**
   * Normalizes the current instance of the ServerlessContainer.
   * Creates a copy of the ServerlessContainer, invokes normalization hooks if available, and returns the normalized copy.
   *
   * @returns A normalized version of the ServerlessContainer instance.
   */
  normalize(): ServerlessContainer & Specification.ServerlessContainer {
    const copy = new ServerlessContainer(this as any) as ServerlessContainerIntersection;
    return getLifecycleHooks('ServerlessContainer')?.normalize?.(copy) || copy;
  }
}

export const _ServerlessContainer = ServerlessContainer as ServerlessContainerConstructor;
