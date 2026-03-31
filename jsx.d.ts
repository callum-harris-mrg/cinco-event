export {};

declare global {
  namespace JSX {
    // Fallback typing so JSX works even if editor TS misses React globals.
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

