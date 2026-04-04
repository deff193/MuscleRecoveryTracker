import { colors } from "@/theme/colors";
import { StatusState } from "@/core/taxonomy/types";

export function getStatusLabel(statusState: StatusState) {
  switch (statusState) {
    case "ready":
      return "Ready";
    case "mostly_ready":
      return "Mostly ready";
    case "recovering":
      return "Recovering";
    case "rest":
      return "Rest";
  }
}

export function getStatusColor(statusState: StatusState) {
  switch (statusState) {
    case "ready":
      return colors.feedback.ready;
    case "mostly_ready":
      return colors.feedback.mostlyReady;
    case "recovering":
      return colors.feedback.recovering;
    case "rest":
      return colors.feedback.rest;
  }
}
