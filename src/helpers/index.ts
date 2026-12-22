import { ETargets } from "@/constants/site";

export const ymFunc = (target: ETargets) => {
  if (process.env.NODE_ENV !== "production") {
    return;
  }

  try {
    (window as any).ym(115110842, "reachGoal", target);
  } catch (e) {
    console.error("Yandex Metrika error:", e);
  }
};
