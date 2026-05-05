export const sanityInstructions = {
  datasetEnv: "NEXT_PUBLIC_SANITY_DATASET",
  projectEnv: "NEXT_PUBLIC_SANITY_PROJECT_ID",
  studioPath: "/studio"
};

export function isSanityConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SANITY_DATASET &&
      process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  );
}
