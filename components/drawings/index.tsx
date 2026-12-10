import type { ComponentType } from "react";
import Week01Drawing from "./week-01";
import Week02Drawing from "./week-02";
import Week03Drawing from "./week-03";
import Week04Drawing from "./week-04";
import Week05Drawing from "./week-05";
import Week06Drawing from "./week-06";
import Week07Drawing from "./week-07";
import Week08Drawing from "./week-08";
import Week09Drawing from "./week-09";
import Week10Drawing from "./week-10";
import Week11Drawing from "./week-11";
import Week12Drawing from "./week-12";
import Week13Drawing from "./week-13";
import Week14Drawing from "./week-14";
import Week15Drawing from "./week-15";
import Week16Drawing from "./week-16";

/** The animated line drawing that opens each week until its photos are added. */
const drawings: Record<number, ComponentType> = {
  1: Week01Drawing,
  2: Week02Drawing,
  3: Week03Drawing,
  4: Week04Drawing,
  5: Week05Drawing,
  6: Week06Drawing,
  7: Week07Drawing,
  8: Week08Drawing,
  9: Week09Drawing,
  10: Week10Drawing,
  11: Week11Drawing,
  12: Week12Drawing,
  13: Week13Drawing,
  14: Week14Drawing,
  15: Week15Drawing,
  16: Week16Drawing,
};

export function WeekDrawing({ week }: { week: number }) {
  const Drawing = drawings[week];
  return Drawing ? <Drawing /> : null;
}
