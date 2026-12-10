import test from "node:test";
import assert from "node:assert/strict";
import { getPublicRegistrationUrl, weddingRelay, type RegistrationSettings } from "../../src/config/wedding-relay";

const open: RegistrationSettings = {
  status: "open",
  formUrl: "https://docs.google.com/forms/d/e/verified-example/viewform",
  formVerified: true,
};

test("只在入口已核實且明確開放時提供報名，不將登記當成試辦季度確認", () => {
  assert.equal(getPublicRegistrationUrl(weddingRelay.registration), weddingRelay.registration.formUrl);
  assert.equal(getPublicRegistrationUrl({ ...open, status: "upcoming" }), null);
  assert.equal(getPublicRegistrationUrl({ ...open, status: "paused" }), null);
  assert.equal(getPublicRegistrationUrl({ ...open, formVerified: false }), null);
});

test("僅開啟已確認的 Google 公開作答網址，拒絕編輯頁與偽裝來源", () => {
  assert.equal(getPublicRegistrationUrl(open), open.formUrl);
  for (const formUrl of [
    "", "javascript:alert(1)", "http://docs.google.com/forms/d/e/example/viewform",
    "https://docs.google.com/forms/d/example/edit",
    "https://docs.google.com/forms/d/e/example/edit",
    "https://docs.google.com.evil.example/forms/d/e/example/viewform",
    "https://user:password@docs.google.com/forms/d/e/example/viewform",
    "https://docs.google.com/forms/d/e/example/viewform?email=private",
  ]) assert.equal(getPublicRegistrationUrl({ ...open, formUrl }), null, formUrl);
});
