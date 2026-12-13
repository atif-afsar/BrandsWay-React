import CLIENTS from "./clients.json";

/**
 * Only clients who approved being shown (audit B8). Edit clients.json to add a client;
 * no code change is needed.
 */
export const APPROVED_CLIENTS = CLIENTS.filter((c) => c.approvedByClient);

export const getClient = (slug) => APPROVED_CLIENTS.find((c) => c.slug === slug) || null;

/** Results with a real value only: an empty value means "not approved yet". */
export const clientResults = (client) => (client?.results || []).filter((r) => r.value);

export const hasTestimonial = (client) => Boolean(client?.testimonial?.quote && client?.testimonial?.person);
