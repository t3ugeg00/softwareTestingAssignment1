import { divide } from "../src/calculator.js";

describe('divide', () => {
    it('Divides two numbers', () => {
        expect(divide(2, 1)).toBe(2)
    })

    it('Throws when an argument is string', () => {
        expect(() => divide('2', 1)).toThrow('Both arguments must be numbers')
    })

    it('Throws when an argument is NaN', () => {
        expect(() => divide(NaN, 1)).toThrow('Arguments cannot be NaN')
    })

    it('Throws when the second argument is zero', () => {
        expect(() => divide(2, 0)).toThrow('Division by zero is not allowed')
    })

    it('Throws when an argument is too large', () => {
        expect(() => divide(99999999999999999999999 / 1)).toThrow('Both arguments must be numbers')
    })
})