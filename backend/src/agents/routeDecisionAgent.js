/**
 * Route Decision Agent
 * Evaluates patient accessibility constraints and customizes wayfinding criteria
 */

export class RouteDecisionAgent {
  async run(state) {
    const { accessibilityMode = 'STANDARD', userProfile } = state;
    const effectiveMode = userProfile?.accessibilityMode || accessibilityMode;

    const routeCriteria = {
      mode: effectiveMode,
      avoidStairs: ['WHEELCHAIR', 'ELDERLY'].includes(effectiveMode),
      requireElevators: ['WHEELCHAIR', 'ELDERLY'].includes(effectiveMode),
      voiceAssistedSteps: effectiveMode === 'BLIND',
      visualBeaconEmphasis: effectiveMode === 'DEAF',
      restStopsIncluded: effectiveMode === 'ELDERLY',
      tactileGuidance: effectiveMode === 'BLIND'
    };

    return {
      ...state,
      routeCriteria
    };
  }
}
