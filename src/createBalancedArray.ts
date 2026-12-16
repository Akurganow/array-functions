/**
 * Creates an array of `length` integers whose sum equals `sum`, distributing the sum as evenly as possible.
 *
 * - The remainder that cannot be split evenly is spread one unit at a time from the start of the array.
 * - A negative `sum` produces non-positive elements.
 * - A zero or negative `length` produces an empty array without validating `sum`.
 *
 * @param length The number of elements. Must be an integer, and at most `4294967295`.
 * @param sum The sum of all elements. Must be a safe integer.
 * @returns The balanced array.
 * @throws {RangeError} If `length` is not an integer. If `length` is positive, also if `length` is not a safe
 * integer or exceeds `4294967295` (the engine's maximum array length), or if `sum` is not a safe integer (above
 * `Number.MAX_SAFE_INTEGER` in absolute value the arithmetic is no longer exact, so the result is not guaranteed to
 * add up to `sum`). A length within the limit can still run out of memory.
 *
 * @example
 * createBalancedArray(5, 10) // [2, 2, 2, 2, 2]
 * createBalancedArray(3, 10) // [4, 3, 3]
 * createBalancedArray(3, -5) // [-2, -2, -1]
 * createBalancedArray(0, 10) // []
 */
export default function createBalancedArray(length: number, sum: number): number[] {
	if (!Number.isInteger(length)) {
		throw new RangeError(`Length must be an integer, received ${String(length)}.`)
	}

	if (length <= 0) {
		return []
	}

	if (!Number.isSafeInteger(length)) {
		throw new RangeError(`Length must be a safe integer, received ${String(length)}.`)
	}

	if (length > 2 ** 32 - 1) {
		throw new RangeError(`Length must not exceed 4294967295, received ${String(length)}.`)
	}

	if (!Number.isInteger(sum)) {
		throw new RangeError(`Sum must be an integer, received ${String(sum)}.`)
	}

	if (!Number.isSafeInteger(sum)) {
		throw new RangeError(`Sum must be a safe integer, received ${String(sum)}.`)
	}

	const sign = sum < 0 ? -1 : 1
	const absoluteSum = Math.abs(sum)
	const baseValue = Math.floor(absoluteSum / length)
	const remainder = absoluteSum % length

	const result: number[] = []

	for (let index = 0; index < length; index++) {
		const value = baseValue + (index < remainder ? 1 : 0)

		// Multiplying keeps zero as `0` rather than `-0`.
		result.push(value === 0 ? 0 : value * sign)
	}

	return result
}
