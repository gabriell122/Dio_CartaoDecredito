function normalize(number) {
	return String(number).replace(/[^0-9]/g, '');
}

function luhnCheck(number) {
	const digits = String(number).split('').reverse().map(d => parseInt(d, 10));
	let sum = 0;
	for (let i = 0; i < digits.length; i++) {
		let d = digits[i];
		if (i % 2 === 1) {
			d *= 2;
			if (d > 9) d -= 9;
		}
		sum += d;
	}
	return sum % 10 === 0;
}

function inRange(num, start, end) {
	const n = parseInt(num, 10);
	return n >= start && n <= end;
}

function detectCardBrand(input) {
	const number = normalize(input);
	if (!number) return { brand: 'Unknown', valid: false };

	const len = number.length;
	const prefixes = (n) => number.startsWith(String(n));

	// Visa: starts with 4, length 13 or 16 or 19
	if (prefixes(4) && [13,16,19].includes(len)) return { brand: 'Visa', valid: luhnCheck(number) };

	// MasterCard: 51-55, 2221-2720, length 16
	const first2 = number.slice(0,2);
	const first4 = number.slice(0,4);
	const first6 = number.slice(0,6);
	if (len === 16 && (inRange(first2,51,55) || inRange(first4,2221,2720))) return { brand: 'MasterCard', valid: luhnCheck(number) };

	// American Express: 34, 37, length 15
	if (len === 15 && (prefixes(34) || prefixes(37))) return { brand: 'American Express', valid: luhnCheck(number) };

	// Discover: 6011, 622126-622925, 644-649, 65 (length 16 or 19)
	if ((len === 16 || len === 19) && (prefixes(6011) || inRange(first6,622126,622925) || inRange(number.slice(0,3),644,649) || prefixes(65))) return { brand: 'Discover', valid: luhnCheck(number) };

	// Diners Club: 300-305, 36, 38 (14 digits)
	if (len === 14 && (inRange(number.slice(0,3),300,305) || prefixes(36) || prefixes(38))) return { brand: 'Diners Club', valid: luhnCheck(number) };

	// JCB: 3528-3589 (length 16)
	if (len === 16 && inRange(number.slice(0,4),3528,3589)) return { brand: 'JCB', valid: luhnCheck(number) };

	// Maestro (common prefixes)
	const maestroPrefixes = ['5018','5020','5038','6304','6759','6761','6762','6763'];
	if (maestroPrefixes.some(p => prefixes(p)) && (len >= 12 && len <= 19)) return { brand: 'Maestro', valid: luhnCheck(number) };

	return { brand: 'Unknown', valid: luhnCheck(number) };
}

if (require.main === module) {
	const arg = process.argv[2];
	if (!arg) {
		console.log('Uso: node index.js <numero_cartao>');
		process.exit(1);
	}
	const res = detectCardBrand(arg);
	console.log(`Bandeira: ${res.brand}`);
	console.log(`Validação Luhn: ${res.valid ? 'VÁLIDO' : 'INVÁLIDO'}`);
}

module.exports = { detectCardBrand, luhnCheck };
