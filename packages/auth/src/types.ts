export interface User {
	id: string;
	name: string;
	email: string;
	emailVerified: boolean;
	image: string | null;
	createdAt: string;
	updatedAt: string;
}

export interface Session {
	id: string;
	userId: string;
	token: string;
	expiresAt: string;
	ipAddress: string | null;
	userAgent: string | null;
	createdAt: string;
	updatedAt: string;
}

export interface SessionData {
	user: User;
	session: Session;
}

export interface AuthError {
	message: string;
	code?: string;
}

export interface AuthResponse<T = unknown> {
	data?: T;
	error?: AuthError;
}
