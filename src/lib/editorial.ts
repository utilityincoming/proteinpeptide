type Person = { "@type": "Person"; name: string; url?: string };

// TODO: Add only confirmed, publicly credited editorial contributors.
export const editorial: { author?: Person; reviewedBy?: Person } = {};
