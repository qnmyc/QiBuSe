export type Result<TOk, TError> =
  | { ok: true; value: TOk }
  | { ok: false; error: TError };
