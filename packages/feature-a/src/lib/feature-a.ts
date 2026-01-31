// This import violates module boundaries - feature-a (scope:a) cannot import from feature-b (scope:b)
// Uncomment the next line to see the violation:
import { featureB } from '@demo/feature-b';

// This import is allowed - features can import from shared
import { sharedUtils } from '@demo/shared-utils';

export function featureA(): string {
  console.log(sharedUtils());
  return 'feature-a';
}
