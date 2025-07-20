import type {TargetIdentifier} from "@anio-software/enkore-private.spec/primitives"

const hybridTargets = [
	"js-hybrid",
	"js-hybrid-lite",
	"jsx-hybrid"
]

export function isHybridTarget(target: TargetIdentifier): boolean {
	return hybridTargets.includes(target)
}
