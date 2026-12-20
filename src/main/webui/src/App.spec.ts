import { assert, test } from "vitest";

test('Test Testing', ()=> {
   const one = 1
   const two = 2
   const three = 3
   assert.equal(three, one + two)
});