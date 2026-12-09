import { test } from "node:test";
import assert from "node:assert/strict";
import { retry } from "../src/utils/retry";
import { error } from "node:console";

test("Deve recuperar a operação após falhas temporárias", async () => {
  let attempts = 0;

  const simulateRequest = async (): Promise<string> => {
    attempts++;

    if (attempts < 3) {
      throw {
        status: 503,
        message: "Service Unavailable",
      };
    }

    return "Sucesso";
  };

  const result = await retry(simulateRequest, {
    attempts: 3,
    delay: 10,
  });

  assert.equal(result, "Sucesso");
  assert.equal(attempts, 3);
});

test("Deve interromper a operação diante de erros permanentes", async () => {
  let attempts = 0;

  const permanetError = {
    status: 401,
    message: "Unauthorized",
  };

  const simulateRequest = async (): Promise<string> => {
    attempts++;

    throw permanetError;
  };

  await assert.rejects(
    () => retry(simulateRequest, { attempts: 3, delay: 10 }),
    (error: unknown) => {
      assert.strictEqual(error, permanetError);

      return true;
    },
  );

  assert.equal(attempts, 1);
});

test("Deve interromper a operação após esgotar as tentativas", async () => {
  let attempts = 0;

  const temporaryError = {
    status: 503,
    message: "Service Unavailable",
  };

  const simulateRequest = async (): Promise<string> => {
    attempts++;

    throw temporaryError;
  };

  await assert.rejects(
    () => retry(simulateRequest, { attempts: 3, delay: 10 }),
    (error: unknown) => {
      assert.strictEqual(error, temporaryError);

      return true;
    },
  );

  assert.equal(attempts, 3);
});
