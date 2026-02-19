import { add, substract, multiply, divide } from "./calculator.js";

describe('calculator', () => {

    //groupped tests
    describe('addition', () => {

        test('positive addition', () => {
            expect(add(2, 2)).toBe(4);
        });

        test('neative addition', () => {
            expect(add(2, -1)).toBe(1);
        });
    });

    test('multiply', () => {
        expect(typeof multiply(3, 2)).toBe("number");
    });

    test('substract', () => {
        expect(substract(3, 2)).toBe(1);
    });

    describe('division', () => {

        test('regular division', () => {
            expect(divide(6, 2)).toBe(3);
        });

        test('divide by zero', () => {
            //for toThrow, must use callback func
            //expect(()=> function_here()).toThrow()
            expect(() => divide(1, 0)).toThrow();
        })
    });

});