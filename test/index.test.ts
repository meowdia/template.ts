// SPDX-FileCopyrightText: 2026 Meowdia Community
// SPDX-License-Identifier: MIT OR Apache-2.0

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { meow } from "../src/index.ts";

describe("meow", () => {
	it("meows once by default", () => {
		assert.equal(meow(), "meow");
	});

	it("meows as many times as asked", () => {
		assert.equal(meow(8), "meowmeowmeowmeowmeowmeowmeowmeow");
	});
});
