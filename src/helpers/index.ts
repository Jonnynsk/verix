import { ETargets } from "@/constants/site";

export const ymFunc = (target: ETargets) => {
  try {
    (window as any).ym(115110842, "reachGoal", target);
  } catch (e) {
    console.error("Yandex Metrika error:", e);
  }
};
