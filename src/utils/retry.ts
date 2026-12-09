import type { RetryOptions } from "../types/retryOptions.js";

export const wait = (milliseconds: number): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
};

export const isRetryableError = (error: unknown): boolean => {
  if (typeof error !== "object" || error === null) {
    return false;
  }

  const status = "status" in error ? error.status : undefined;

  return (
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504
  );
};

export const retry = async <T>(
  callback: () => Promise<T>,
  options: RetryOptions = {},
): Promise<T> => {
  const { attempts = 3, delay = 1000 } = options;

  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await callback();
    } catch (error) {
      if (!isRetryableError(error) || attempt === attempts) {
        throw error;
      }

      const backoff = delay * 2 ** (attempt - 1);

      console.warn(
        `[Retry] Tentativa ${attempt}/${attempts} falhou. ` +
          `Tentando novamente em ${backoff}ms.`,
      );

      await wait(backoff);
    }
  }

  throw new Error("Todas as tentativas falharam.");
};
