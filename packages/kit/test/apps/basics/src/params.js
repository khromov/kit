import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	lowercase: (param) => {
		if (!/^[a-z]+$/.test(param)) return;
		return param;
	},
	uppercase: (param) => {
		if (!/^[A-Z]+$/.test(param)) return;
		return param;
	},
	numeric: (param) => {
		const value = parseInt(param);
		if (isNaN(value)) return;
		return value;
	},
	bigint: (param) => BigInt(param),
	// reserved words must be usable as matcher names (#14792)
	function: (param) => (param === 'fn' ? param : undefined),
	class: (param) => (param === 'cls' ? param : undefined),
	default: (param) => (param === 'def' ? param : undefined)
});
