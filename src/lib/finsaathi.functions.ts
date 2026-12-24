import { createServerFn } from "@tanstack/react-start";
import {
  assistantInput,
  budgetInput,
  fraudInput,
  runAssistant,
  runBudgetAdvice,
  runFraudCheck,
} from "./finsaathi.server";

export const checkFraud = createServerFn({ method: "POST" })
  .inputValidator((d) => fraudInput.parse(d))
  .handler(async ({ data }) => runFraudCheck(data));

export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((d) => assistantInput.parse(d))
  .handler(async ({ data }) => runAssistant(data));

export const getBudgetAdvice = createServerFn({ method: "POST" })
  .inputValidator((d) => budgetInput.parse(d))
  .handler(async ({ data }) => runBudgetAdvice(data));
