export const ALLOWED_ORIGINS = [
	"http://localhost:3000",
	"http://localhost:3001",
	"http://localhost:3002",
	"http://localhost:3003",
	"http://localhost:3004",
	"http://localhost:3005",
	"http://localhost:3006",
	"http://localhost:3007",
	"http://localhost:5173",
	"http://localhost:5174",
	"https://app.useautumn.com",
	"https://staging.useautumn.com",
	"https://dev.useautumn.com",
	"https://api.staging.useautumn.com",
	"https://checkout.useautumn.com",
	"https://localhost:8080",
];

/** Allow any *.localhost or localhost origin in dev for multi-worktree support */
export const isAllowedOrigin = (origin: string): string | undefined => {
	if (ALLOWED_ORIGINS.includes(origin)) return origin;
	// Extra origins (e.g. a hosted preview dashboard), comma-separated.
	if (
		process.env.CORS_ALLOWED_ORIGINS?.split(",")
			.map((o) => o.trim())
			.includes(origin)
	) {
		return origin;
	}
	if (
		process.env.NODE_ENV !== "production" &&
		/^https?:\/\/(?:[a-zA-Z0-9-]+\.)*localhost(?::\d+)?$/.test(origin)
	) {
		return origin;
	}
	return undefined;
};
