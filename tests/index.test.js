import { describe, expect, it } from "vitest";
import { sayHello } from "../src";

describe("tests for sayHello function with different values", ()=>{
    it("should return 'Hello BOB' when called with 'bob' as an argument", ()=>{
        const r = sayHello("bob")
        expect(r).toBe("Hello BOB")
    })


});