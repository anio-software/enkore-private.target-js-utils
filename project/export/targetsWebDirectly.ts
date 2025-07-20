import type {TargetIdentifier} from "@anio-software/enkore-private.spec/primitives"
import {targetsWeb} from "./targetsWeb.ts"
import {isHybridTarget} from "./isHybridTarget.ts"

export function targetsWebDirectly(target: TargetIdentifier): boolean {
	return targetsWeb(target) && !isHybridTarget(target)
}
