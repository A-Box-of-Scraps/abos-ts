import { greet } from "#src/index";
import { describe, expect, it } from "vitest";

describe("hello-world", () => {
	it("greets the world by default", () => {
		// Arrange
		expect.hasAssertions();

		// Act
		const greeting = greet();

		// Assert
		expect(greeting).toBe("Hello, world!");
	});

	it("greets the supplied name", () => {
		// Arrange
		expect.hasAssertions();

		// Act
		const greeting = greet("Ada");

		// Assert
		expect(greeting).toBe("Hello, Ada!");
	});
});
