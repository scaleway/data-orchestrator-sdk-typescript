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

import { builder, Builder, BuildOptions } from '../../builder';
import { Classes } from '../classes';
import { ServerlessContainerHTTPBodyIntersection } from '../classes/serverless-container-http-body';
import { Specification } from '../definitions';

/**
 * The internal function used by the builder proxy to validate and return its underlying object
 * @param {Specification.ServerlessContainerHTTPBody} model The proxied object
 * @param {BuildOptions} options The build options to use
 * @returns {ServerlessContainerHTTPBodyIntersection} The built object
 */
function buildingFn(
  model: Specification.ServerlessContainerHTTPBody,
  options: BuildOptions,
): ServerlessContainerHTTPBodyIntersection {
  const instance = new Classes.ServerlessContainerHTTPBody(model);
  if (options.validate) instance.validate();
  return (options.normalize ? instance.normalize() : instance) as ServerlessContainerHTTPBodyIntersection;
}

/**
 * A factory to create a builder proxy for the type `ServerlessContainerHTTPBodyIntersection`
 * @returns {Builder<ServerlessContainerHTTPBodyIntersection, ServerlessContainerHTTPBodyIntersection>} A builder for `ServerlessContainerHTTPBodyIntersection`
 */
export const serverlessContainerHTTPBodyBuilder = (
  model?: Partial<Specification.ServerlessContainerHTTPBody>,
): Builder<Partial<Specification.ServerlessContainerHTTPBody>, ServerlessContainerHTTPBodyIntersection> =>
  builder<Specification.ServerlessContainerHTTPBody, ServerlessContainerHTTPBodyIntersection>(model, buildingFn);
