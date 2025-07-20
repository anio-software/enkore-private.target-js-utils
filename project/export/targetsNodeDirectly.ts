import type {TargetIdentifier} from "@anio-software/enkore-private.spec/primitives"
import {targetsNode} from "./targetsNode.ts"
import {isHybridTarget} from "./isHybridTarget.ts"

export function targetsNodeDirectly(target: TargetIdentifier): boolean {
	return targetsNode(target) && !isHybridTarget(target)
}
