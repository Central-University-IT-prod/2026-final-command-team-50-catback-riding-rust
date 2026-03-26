// [path]: apps/frontend/src/shared/lib/logger.ts
import kleur from 'kleur';
export class Logger {
	static output(message: string, color: 'red' | 'green' | 'cyan') {
		if (color === 'red') return kleur.red().bold().underline(message);
		if (color === 'green') return kleur.green().bold().underline(message);
		if (color === 'cyan') return kleur.cyan().bold().underline(message);
	}
	static log(message: string) {
		console.log(`[LOG]: ${this.output(message, 'cyan')}`);
	}

	static error(message: string) {
		console.error(`[ERROR]: ${this.output(message, 'red')}`);
	}

	static warn(message: string) {
		console.warn(`[WARN]: ${this.output(message, 'green')}`);
	}
}
