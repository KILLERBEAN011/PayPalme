import assert from "node:assert/strict";
import test from "node:test";
import { profileImageSchema } from "./profile-image";

test("profile image validation", async (t) => {
  await t.test("allows supported base64 images and clearing a photo", () => {
    assert.equal(
      profileImageSchema.safeParse("data:image/jpeg;base64,aGVsbG8=").success,
      true,
    );
    assert.equal(profileImageSchema.safeParse(null).success, true);
  });

  await t.test("rejects unsupported image formats and oversized data", () => {
    assert.equal(
      profileImageSchema.safeParse("data:image/svg+xml;base64,PHN2Zz4=").success,
      false,
    );
    assert.equal(
      profileImageSchema.safeParse(`data:image/jpeg;base64,${"a".repeat(400_001)}`)
        .success,
      false,
    );
  });
});
